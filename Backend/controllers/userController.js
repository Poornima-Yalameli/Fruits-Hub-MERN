const User = require("../models/userSchema");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "FruitsHub2025!";

//User---signup route
module.exports.signupUser = async (req, res) => {
  const { username, email, password } = req.body;

  //check if the user already exist
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(400).json({ message: "User already exists!" });
  }

  //create new user
  const newUser = new User({
    username,
    email,
    password,
  });
  await newUser.save();
  res.status(201).json({ message: "User created successfully" });
};

//user----login page
module.exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
      username: user.username,
    },
    JWT_SECRET,
    { expiresIn: "1y" }
  );
  res.json({ message: "Login successful", token });
};

//user---log out
module.exports.logoutUser = (req, res) => {
  res.json({ message: "Logout successful" });
};
//protected route for user profile
module.exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json({
    username: user.username,
    email: user.email,
  });
};

//add user address
module.exports.addAddress = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { fullname, phone, street, city, state, pincode, isDefault } = req.body;

  if (isDefault) {
    for (let i = 0; i < user.addresses.length; i++) {
      user.addresses[i].isDefault = false;
    }
  }

  user.addresses.push({
    fullname,
    phone,
    street,
    city,
    state,
    pincode,
    isDefault,
  });
  await user.save();

  res.status(201).json({
    message: "Address added successfully!",
    addresses: user.addresses,
  });
};

// Get user addresses
module.exports.getAddresses = async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // If user.addresses doesn't exist yet, return empty array
  res.status(200).json({ addresses: user.addresses || [] });
};

//forgot password
module.exports.resetPassword = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    user.password = password;
    await user.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};
