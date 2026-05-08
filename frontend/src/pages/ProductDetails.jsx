import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import { addToCart } from "../utils/cart";

import { FaCartPlus, FaStar, FaMinus, FaPlus } from "react-icons/fa";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    API.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p style={{ padding: 20 }}>Loading...</p>;

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
    alert("Added to cart");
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
          gap: 30px;
        }

        .glass {
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border-radius: 15px;
          padding: 20px;
          animation: fadeUp 0.4s ease;
        }

        .img-box {
          overflow: hidden;
          border-radius: 15px;
        }

        .img-box img {
          width: 100%;
          height: 350px;
          object-fit: cover;
          transition: 0.3s;
        }

        .img-box:hover img {
          transform: scale(1.2);
        }

        .stars {
          color: gold;
        }

        .qty {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 15px 0;
        }

        .btn {
          padding: 8px 12px;
          border: none;
          border-radius: 8px;
          background: #00d4ff;
          cursor: pointer;
        }

        .add {
          width: 100%;
          margin-top: 10px;
          padding: 12px;
          border-radius: 10px;
          border: none;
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
        <div className="container">
          {/* IMAGE */}
          <div className="glass img-box">
            <img src={`http://localhost:5000${product.image}`} />
          </div>

          {/* DETAILS */}
          <div className="glass">
            <h2>{product.name}</h2>

            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <h3>₹{product.price}</h3>

            <p>{product.description}</p>

            {/* QUANTITY */}
            <div className="qty">
              <button
                className="btn"
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
              >
                <FaMinus />
              </button>

              <span>{qty}</span>

              <button className="btn" onClick={() => setQty(qty + 1)}>
                <FaPlus />
              </button>
            </div>

            <button className="add" onClick={handleAdd}>
              <FaCartPlus /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;
