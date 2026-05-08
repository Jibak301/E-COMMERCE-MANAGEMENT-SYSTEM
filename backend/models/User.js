const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,

  role: {
    type: String,
    enum: ["customer", "seller", "admin"],
    default: "customer",
  },

  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "approved",
  },

  gstNumber: String,
  gstImage: String,
});

module.exports = mongoose.model("User", userSchema);
