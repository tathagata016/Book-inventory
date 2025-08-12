const jwt = require("jsonwebtoken");
// Middleware to protect routes - verify token and attach user info to req.user
const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "jwt");
    req.user = decoded; // decoded payload: { userId, role, iat, exp }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token is not valid" });
  }
};

// Middleware to restrict access only to admin users
const admin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authorized" });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin only access" });
  }
  next();
};

module.exports = { protect, admin };
