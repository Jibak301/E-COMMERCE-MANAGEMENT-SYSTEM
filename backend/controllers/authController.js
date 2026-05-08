const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// CUSTOMER REGISTER
exports.register = async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);

  const user = await User.create({
    ...req.body,
    password: hashed,
    role: "customer",
  });

  res.json(user);
};

// SELLER REGISTER
exports.registerSeller = async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);

  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: hashed,
    role: "seller",
    gstNumber: req.body.gstNumber,
    gstImage: `/uploads/${req.file.filename}`,
    status: "pending",
  });

  res.json({ msg: "Seller registered, wait for approval" });
};

// LOGIN
exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.status(400).json({ msg: "User not found" });

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.status(400).json({ msg: "Wrong password" });

  if (user.role === "seller" && user.status !== "approved") {
    return res.status(403).json({ msg: "Seller not approved yet" });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ user, token });
};
