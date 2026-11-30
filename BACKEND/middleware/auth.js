const crypto = require("crypto");

function isLoggedIn(req, res, next) {
  if (req.session && req.session.user) {
    next();
  } else {
    res.status(401).json({ error: "Not authenticated" });
  }
}

function isProAccess(req, res, next) {
  // Check session first
  if (req.session && req.session.proAccess) {
    return next();
  }

  // Fall back to token header
  const token = req.headers["x-pro-token"];
  if (token) {
    const SPECIAL_PASSWORD = process.env.PRO_SPECIAL_PASSWORD;
    const SECRET = process.env.SESSION_SECRET || "hostel_secret";
    const expected = crypto.createHmac("sha256", SECRET).update(SPECIAL_PASSWORD).digest("hex");
    if (token === expected) {
      return next();
    }
  }

  res.status(403).json({ error: "No pro access" });
}

module.exports = { isLoggedIn, isProAccess };
