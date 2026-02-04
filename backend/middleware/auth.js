const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  // We look for the token in cookies now to match your controller
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id; 
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token." });
  }
};