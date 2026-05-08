import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// 🔥 COMPONENTS
import Navbar from "./components/Navbar";

// 🔥 PAGES
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import CategoryPage from "./pages/CategoryPage";
import Seller from "./pages/Seller";
import SellerLogin from "./pages/SellerLogin";

import Admin from "./pages/Admin";
import AdminLogin from "./pages/adminlogin";

import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Success from "./pages/success";

import ProductDetails from "./pages/ProductDetails";

function App() {
  return (
    <Router>
      {/* 🔥 NAVBAR */}
      <Navbar />

      <Routes>
        {/* 🏠 PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* 🔐 AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🛒 USER */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/success" element={<Success />} />

        {/* 🧑‍💼 SELLER */}
        <Route path="/seller" element={<Seller />} />
        <Route path="/seller-login" element={<SellerLogin />} />

        {/* ⚙️ ADMIN */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route
  path="/category/:category"
  element={<CategoryPage />}
/>
      </Routes>

    </Router>
  );
}

export default App;
