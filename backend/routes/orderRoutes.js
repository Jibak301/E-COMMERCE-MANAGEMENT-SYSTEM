const express = require("express");
const router = express.Router();

const {
  createOrder,
  getUserOrders,
  getSellerOrders,
} = require("../controllers/orderController");

// 🛒 CREATE ORDER
router.post("/", createOrder);

// 👤 USER ORDERS
router.get("/user/:id", getUserOrders);

// 🏪 SELLER ORDERS
router.get("/seller/:id", getSellerOrders);

router.put("/:id/cancel", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ msg: "Order not found" });

    if (order.status === "Delivered") {
      return res.status(400).json({ msg: "Cannot cancel delivered order" });
    }

    order.status = "Cancelled";
    await order.save();

    res.json({ msg: "Order cancelled" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});
module.exports = router;
