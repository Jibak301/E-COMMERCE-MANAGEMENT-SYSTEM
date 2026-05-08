const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Product = require("../models/Product");

// 🔥 GET SELLERS
router.get("/sellers", async (req, res) => {
  const sellers = await User.find({ role: "seller" });
  res.json(sellers);
});

// 🔥 APPROVE SELLER
router.put("/approve/:id", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, {
    status: "approved",
  });
  res.json({ msg: "Seller approved" });
});

// 🔥 REJECT SELLER
router.put("/reject/:id", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, {
    status: "rejected",
  });
  res.json({ msg: "Seller rejected" });
});

// 🔥 GET PRODUCTS
router.get("/products", async (req, res) => {
  const products = await Product.find().populate("seller", "email");
  res.json(products);
});

// 🔥 APPROVE PRODUCT
router.put("/product-approve/:id", async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, {
    status: "approved",
  });
  res.json({ msg: "Product approved" });
});

// 🔥 REJECT PRODUCT
router.put("/product-reject/:id", async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, {
    status: "rejected",
  });
  res.json({ msg: "Product rejected" });
});

// 🔥 DELETE PRODUCT
router.delete("/product/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.json({ msg: "Product deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Delete failed" });
  }
});

module.exports = router;
