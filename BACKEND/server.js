const express = require("express");
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const dataRoutes = require("./routes/data");
const uploadRoutes = require("./routes/uploads");

const app = express();
const server = http.createServer(app);

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Socket.IO with CORS
const io = new Server(server, {
  cors: {
    origin: CLIENT_URL,
    methods: ["GET", "POST"],
    credentials: true
  }
});

// CORS
app.use(cors({
  origin: CLIENT_URL,
  credentials: true
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session
const isProduction = process.env.NODE_ENV === "production";
const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || "hostel_secret",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    collectionName: "sessions",
    ttl: 24 * 60 * 60, // 1 day
  }),
  cookie: {
    secure: isProduction,
    httpOnly: true,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000
  }
});

app.set("trust proxy", 1);
app.use(sessionMiddleware);

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API Routes
app.use("/api", authRoutes);
app.use("/api", dataRoutes);
app.use("/api", uploadRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    // Drop stale email_1 index if present
    try {
      const coll = mongoose.connection.db.collection("users");
      const indexes = await coll.indexes();
      const hasEmailIndex = indexes.some(idx => idx.name === "email_1");
      if (hasEmailIndex) {
        await coll.dropIndex("email_1");
        console.log("Dropped stale index: email_1 on users collection");
      }
    } catch (err) {
      if (err && err.codeName !== "IndexNotFound") {
        console.error("Error checking/dropping email_1 index:", err);
      }
    }
  })
  .catch(err => console.log("MongoDB connection error:", err));

// Socket.IO session sharing
io.engine.use((req, res, next) => {
  sessionMiddleware(req, res, next);
});

io.on("connection", (socket) => {
  const session = socket.request.session;

  if (!session || !session.user || !session.user.email) {
    console.log("Unauthenticated socket blocked");
    socket.disconnect();
    return;
  }

  const email = session.user.email;
  const username = email.split("@")[0];

  console.log(`[SOCKET] ${username} connected`);

  socket.broadcast.emit("system-message", {
    message: `${username} joined the chat`
  });

  socket.on("chat-message", (msg) => {
    io.emit("chat-message", {
      user: username,
      message: msg,
      time: new Date().toLocaleTimeString()
    });
  });

  socket.on("disconnect", () => {
    console.log(`[SOCKET] ${username} disconnected`);
    socket.broadcast.emit("system-message", {
      message: `${username} left the chat`
    });
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Backend API running on port ${PORT}`);
});
