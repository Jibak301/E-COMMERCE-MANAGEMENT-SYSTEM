const express = require("express");
const router = express.Router();
const {
  register,
  login,
  registerSeller,
} = require("../controllers/authController");
const upload = require("../middleware/upload");

router.post("/register", register);
router.post("/seller-register", upload.single("gstImage"), registerSeller);
router.post("/login", login);

module.exports = router;
