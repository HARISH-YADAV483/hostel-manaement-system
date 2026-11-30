function isLoggedIn(req, res, next) {
  if (req.session && req.session.user) {
    next();
  } else {
    res.status(401).json({ error: "Not authenticated" });
  }
}

function isProAccess(req, res, next) {
  if (req.session && req.session.proAccess) {
    next();
  } else {
    res.status(403).json({ error: "No pro access" });
  }
}

module.exports = { isLoggedIn, isProAccess };
