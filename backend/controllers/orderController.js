const Order = require("../models/Order");

// ✅ CREATE ORDER
exports.createOrder = async (req, res) => {
  try {
    const { user, items, total, address, paymentMethod } = req.body;

    // 🔥 VALIDATION
    if (!user || !items || items.length === 0) {
      return res.status(400).json({ msg: "Invalid order data" });
    }

    // 🔥 CHECK SELLER EXISTS
    for (let item of items) {
      if (!item.seller) {
        return res.status(400).json({
          msg: "Seller missing in product",
        });
      }
    }

    const order = await Order.create({
      user,
      items,
      total,
      address,
      paymentMethod,
    });

    res.json(order);
  } catch (err) {
    console.log("Order Error:", err);
    res.status(500).json({ msg: "Order failed" });
  }
};

// ✅ USER ORDERS
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.params.id }).sort({
      createdAt: -1,
    });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching orders" });
  }
};

// ✅ SELLER ORDERS (only their products)
exports.getSellerOrders = async (req, res) => {
  try {
    const sellerId = req.params.id;

    const orders = await Order.find({
      "items.seller": sellerId,
    });

    // filter only seller items
    const filtered = orders.map((order) => ({
      ...order._doc,
      items: order.items.filter((i) => i.seller.toString() === sellerId),
    }));

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ msg: "Error seller orders" });
  }
};
exports.getSellerOrders = async (req, res) => {
  try {
    const sellerId = req.params.id;

    const orders = await Order.find({
      "items.seller": sellerId,
    })
      .populate("user", "name email")
      .populate("items.product");

    // 🔥 FILTER ONLY SELLER ITEMS
    const filtered = orders.map((order) => ({
      ...order._doc,
      items: order.items.filter((i) => i.seller.toString() === sellerId),
    }));

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ msg: "Error seller orders" });
  }
};
