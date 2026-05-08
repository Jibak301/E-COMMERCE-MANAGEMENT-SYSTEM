const User = require("../models/User");

module.exports = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user || !user.isAdmin) {
      return res.status(403).json({ msg: "Admin only access" });
    }

    next();
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
