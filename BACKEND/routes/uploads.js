const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { isProAccess } = require("../middleware/auth");

const NOTIFICATIONS_FILE = path.join(__dirname, "../data/notifications.json");
const ANNOUNCEMENTS_FILE = path.join(__dirname, "../data/announcements.json");

// Ensure data files exist
if (!fs.existsSync(NOTIFICATIONS_FILE)) {
  fs.writeFileSync(NOTIFICATIONS_FILE, JSON.stringify([]));
}
if (!fs.existsSync(ANNOUNCEMENTS_FILE)) {
  fs.writeFileSync(ANNOUNCEMENTS_FILE, JSON.stringify([]));
}

// Multer setup
const uploadsDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({
  fileFilter: (req, file, cb) => {
    file.mimetype === "application/pdf"
      ? cb(null, true)
      : cb(new Error("Only PDFs allowed"));
  },
  storage
});

// Get notifications
router.get("/notifications", (req, res) => {
  const notifications = JSON.parse(fs.readFileSync(NOTIFICATIONS_FILE));
  res.json(notifications);
});

// Upload notification PDF (pro only)
router.post("/upload-notification", isProAccess, upload.single("pdf"), (req, res) => {
  const notifications = JSON.parse(fs.readFileSync(NOTIFICATIONS_FILE));
  notifications.unshift({
    name: req.file.originalname,
    url: `/uploads/${req.file.filename}`
  });
  fs.writeFileSync(NOTIFICATIONS_FILE, JSON.stringify(notifications, null, 2));
  res.json({ message: "Notification uploaded", notifications });
});

// Get announcements
router.get("/announcements", (req, res) => {
  const announcements = JSON.parse(fs.readFileSync(ANNOUNCEMENTS_FILE));
  res.json(announcements);
});

// Upload announcement PDF (pro only)
router.post("/upload-announcement", isProAccess, upload.single("pdf"), (req, res) => {
  const announcements = JSON.parse(fs.readFileSync(ANNOUNCEMENTS_FILE));
  announcements.unshift({
    name: req.file.originalname,
    url: `/uploads/${req.file.filename}`
  });
  fs.writeFileSync(ANNOUNCEMENTS_FILE, JSON.stringify(announcements, null, 2));
  res.json({ message: "Announcement uploaded", announcements });
});

module.exports = router;
