const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

const User = require("./models/User");
const bcrypt = require("bcryptjs");

dotenv.config();

const app = express();

// 🔥 MIDDLEWARE
app.use(express.json());
app.use(cors());

// 🔥 STATIC (only once)
app.use("/uploads", express.static("uploads"));

// 🔥 ROUTES (clean order)
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

// 🔥 TEST ROUTE
app.get("/", (req, res) => {
  res.send("API Running...");
});

// 🔥 ADMIN SEED
const createAdmin = async () => {
  try {
    const adminEmail = "admin@gmail.com";
    const adminPassword = "123456";

    const existing = await User.findOne({ email: adminEmail });

    if (!existing) {
      const hashed = await bcrypt.hash(adminPassword, 10);

      await User.create({
        name: "Admin",
        email: adminEmail,
        password: hashed,
        role: "admin",
        status: "approved",
      });

      console.log("✅ Admin created");
    } else {
      console.log("⚡ Admin already exists");
    }
  } catch (err) {
    console.log("Admin creation error:", err);
  }
};

// 🔥 START SERVER
const startServer = async () => {
  try {
    await connectDB();

    await createAdmin();

    app.listen(process.env.PORT || 5000, () =>
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`),
    );
  } catch (err) {
    console.error("Server start error:", err);
  }
};

startServer();
