import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaHome, FaBox } from "react-icons/fa";
import { useLocation } from "react-router-dom";

function Success() {
  const [countdown, setCountdown] = useState(5);
  const location = useLocation();

  // 🔥 OPTIONAL: get orderId if you pass it via navigate
  const orderId = location.state?.orderId;

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    setTimeout(() => {
      window.location.href = "/";
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <style>{`
        .page {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg,#0f2027,#203a43,#2c5364);
          color: white;
        }

        .box {
          text-align: center;
          padding: 40px;
          border-radius: 20px;

          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255,255,255,0.2);

          animation: fadeUp 0.5s ease;
        }

        .icon {
          font-size: 80px;
          color: #00ffae;
          animation: pop 0.5s ease;
        }

        .actions {
          margin-top: 20px;
          display: flex;
          gap: 10px;
          justify-content: center;
        }

        button {
          padding: 10px 15px;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          background: linear-gradient(45deg,#00d4ff,#0077ff);
          color: white;
        }

        button:hover {
          transform: scale(1.05);
        }

        @keyframes pop {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }

        @keyframes fadeUp {
          from { opacity:0; transform: translateY(20px); }
          to { opacity:1; transform: translateY(0); }
        }
      `}</style>

      <div className="page">
        <div className="box">
          <FaCheckCircle className="icon" />

          <h2>🎉 Order Placed Successfully!</h2>

          {orderId && (
            <p>
              <b>Order ID:</b> {orderId}
            </p>
          )}

          <p>Redirecting to home in {countdown}s...</p>

          <div className="actions">
            <button onClick={() => (window.location.href = "/")}>
              <FaHome /> Home
            </button>

            <button onClick={() => (window.location.href = "/orders")}>
              <FaBox /> Orders
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Success;
