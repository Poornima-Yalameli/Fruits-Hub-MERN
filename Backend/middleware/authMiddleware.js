const User = require("../models/userSchema");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "FruitsHub2025!";

//Authenticate middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    console.log("No token provided");
    return res.status(404).json({ message: "no token provided" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    console.log("Token missing");
    return res.status(401).json({ message: "Token missing" });
  }

  jwt.verify(token, JWT_SECRET, (err, userData) => {
    if (err) {
      console.log("Invalid or expired token", err);
      return res.status(403).json({ message: "Invalid or expired token" });
    }

    req.user = userData;
    next();
  });
};

//Admin middleware
const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.role !== "admin")
      return res.status(403).json({ message: "Admins only" });
    next();
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
module.exports = { authenticateToken, isAdmin };
