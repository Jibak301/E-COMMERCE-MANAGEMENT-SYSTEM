import React, { useEffect, useState } from "react";
import { getCart, updateQty, removeFromCart, getTotal } from "../utils/cart";

import { FaPlus, FaMinus, FaTrash, FaShoppingCart } from "react-icons/fa";

function Cart() {
  const [cart, setCart] = useState(getCart());

  useEffect(() => {
    const sync = () => setCart(getCart());
    window.addEventListener("cartUpdated", sync);
    return () => window.removeEventListener("cartUpdated", sync);
  }, []);

  const inc = (id, q) => updateQty(id, q + 1);
  const dec = (id, q) => updateQty(id, q - 1);

  const total = getTotal();

  return (
    <>
      <style>{`
        .page {
          min-height: 100vh;
          padding: 30px;
          background: linear-gradient(135deg,#0f2027,#203a43,#2c5364);
          color: white;
        }

        .title {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .glass {
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border-radius: 15px;
          padding: 15px;
          margin-bottom: 15px;
          animation: fadeUp 0.4s ease;
        }

        .row {
          display: grid;
          grid-template-columns: 100px 1fr auto;
          gap: 15px;
          align-items: center;
        }

        img {
          width: 100px;
          height: 80px;
          object-fit: cover;
          border-radius: 10px;
        }

        .qty {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 5px;
        }

        .btn {
          border: none;
          padding: 6px 10px;
          border-radius: 6px;
          cursor: pointer;
          background: #00d4ff;
        }

        .remove {
          background: #ff4d4f;
          color: white;
        }

        .footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
        }

        .checkout {
          padding: 10px 20px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(45deg,#00d4ff,#0077ff);
          color: white;
          cursor: pointer;
        }

        @keyframes fadeUp {
          from { opacity:0; transform: translateY(20px); }
          to { opacity:1; transform: translateY(0); }
        }
      `}</style>

      <div className="page">
        <h2 className="title">
          <FaShoppingCart /> Your Cart
        </h2>

        {cart.length === 0 ? (
          <p>🛒 Cart is empty</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="glass" key={item._id}>
                <div className="row">
                  {/* IMAGE */}
                  <img src={`http://localhost:5000${item.image}`} alt="" />

                  {/* DETAILS */}
                  <div>
                    <h4>{item.name}</h4>
                    <p>₹{item.price}</p>

                    <div className="qty">
                      <button
                        className="btn"
                        onClick={() => dec(item._id, item.quantity)}
                      >
                        <FaMinus />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        className="btn"
                        onClick={() => inc(item._id, item.quantity)}
                      >
                        <FaPlus />
                      </button>
                    </div>
                  </div>

                  {/* ACTION */}
                  <div>
                    <p>₹{item.price * item.quantity}</p>

                    <button
                      className="btn remove"
                      onClick={() => removeFromCart(item._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* TOTAL */}
            <div className="glass footer">
              <h3>Total: ₹{total}</h3>

              <a href="/checkout">
                <button className="checkout">Proceed to Checkout</button>
              </a>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;
