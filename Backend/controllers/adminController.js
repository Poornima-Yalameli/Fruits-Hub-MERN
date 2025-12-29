const User = require("../models/userSchema");
const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

module.exports.registerAdmin = async (req, res) => {
  try {
    const { email, password, username, adminKey } = req.body;

    if (adminKey !== process.env.ADMIN_KEY) {
      return res.status(403).json({ message: "Invalid admin key" });
    }
    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Admin already exists" });

    const admin = new User({
      email,
      password,
      username,
      role: "admin",
    });
    await admin.save();
    res.json({ message: "Admin created successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await User.findOne({ email });

    if (!admin) return res.status(400).json({ message: "Admin not found" });

    if (admin.password !== password)
      return res.status(400).json({ message: "Wrong password" });

    if (admin.role !== "admin")
      return res.status(403).json({ message: "Not an admin" });

    const token = jwt.sign(
      {
        id: admin._id,
        email: admin.email,
        role: admin.role,
        username: admin.username,
      },
      JWT_SECRET,

      { expiresIn: "1y" }
    );

    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

//Admin Logout
module.exports.logOutAdmin = (req, res) => {
  res.json({ message: "Admin logged out successfully" });
};
