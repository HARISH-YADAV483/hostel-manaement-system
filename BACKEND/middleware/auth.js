function isLoggedIn(req, res, next) {
  // Allow all requests without requiring authentication
  next();
}

function isProAccess(req, res, next) {
  // Allow all requests without requiring pro verification
  next();
}

module.exports = { isLoggedIn, isProAccess };
