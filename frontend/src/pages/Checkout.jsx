import React, { useState } from "react";
import API from "../api/api";

function Checkout() {
  const user = JSON.parse(localStorage.getItem("user"));
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (!user) {
    window.location.href = "/login";
    return null;
  }

  if (cart.length === 0) {
    return <h2 style={{ padding: 20 }}>Cart is empty</h2>;
  }

  const [address, setAddress] = useState({});
  const [method, setMethod] = useState("COD");

  const total = cart.reduce((a, c) => a + c.price * c.quantity, 0);

  const placeOrder = async () => {
    try {
      const items = cart.map((i) => ({
        product: i._id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        seller: i.seller || i.seller?._id,
      }));

      await API.post("/orders", {
        user: user._id,
        items,
        total,
        address,
        paymentMethod: method,
      });

      localStorage.removeItem("cart");
      window.location.href = "/success";
    } catch (err) {
      console.log(err);
      alert("Order failed");
    }
  };

  return (
    <>
      <style>{`
        .page {
          min-height: 100vh;
          padding: 30px;
          background: linear-gradient(135deg,#0f2027,#203a43,#2c5364);
          color: white;
        }

        .container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .glass {
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border-radius: 15px;
          padding: 20px;
          animation: fadeUp 0.4s ease;
        }

        input, select {
          width: 100%;
          margin: 10px 0;
          padding: 10px;
          border-radius: 8px;
          border: none;
          outline: none;
        }

        .summary-item {
          display: flex;
          justify-content: space-between;
          margin: 5px 0;
        }

        .btn {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(45deg,#00d4ff,#0077ff);
          color: white;
          cursor: pointer;
          margin-top: 15px;
        }

        .btn:hover {
          transform: scale(1.03);
        }

        @keyframes fadeUp {
          from { opacity:0; transform: translateY(20px); }
          to { opacity:1; transform: translateY(0); }
        }
      `}</style>

      <div className="page">
        <h2>🧾 Checkout</h2>

        <div className="container">
          {/* 📍 ADDRESS */}
          <div className="glass">
            <h3>📍 Shipping Address</h3>

            <input
              placeholder="Full Name"
              onChange={(e) => setAddress({ ...address, name: e.target.value })}
            />

            <input
              placeholder="Phone"
              onChange={(e) =>
                setAddress({ ...address, phone: e.target.value })
              }
            />

            <input
              placeholder="City"
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
            />

            <input
              placeholder="Pincode"
              onChange={(e) =>
                setAddress({ ...address, pincode: e.target.value })
              }
            />

            <input
              placeholder="Full Address"
              onChange={(e) =>
                setAddress({ ...address, addressLine: e.target.value })
              }
            />

            <h3>💳 Payment</h3>

            <select onChange={(e) => setMethod(e.target.value)}>
              <option value="COD">Cash on Delivery</option>
              <option value="UPI">UPI</option>
            </select>
          </div>

          {/* 🛒 SUMMARY */}
          <div className="glass">
            <h3>🛒 Order Summary</h3>

            {cart.map((item) => (
              <div key={item._id} className="summary-item">
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}

            <hr />

            <h3>Total: ₹{total}</h3>

            <button className="btn" onClick={placeOrder}>
              Place Order 🚀
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Checkout;
