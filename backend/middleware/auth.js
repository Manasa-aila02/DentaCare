const jwt = require("jsonwebtoken");

// This middleware protects routes that need admin login
module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access denied. Please login.",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next(); // allow request to continue
  } catch {
    return res.status(401).json({
      success: false,
      message: "Session expired. Please login again.",
    });
  }
};