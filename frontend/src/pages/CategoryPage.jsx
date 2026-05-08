// SINGLE FILE CATEGORY PAGE UPGRADED
// src/pages/CategoryPage.jsx

import React, {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import API from "../api/api";

import { addToCart } from "../utils/cart";

import {
  FaCartPlus,
  FaHeart,
  FaStar,
  FaArrowLeft,
  FaBolt,
  FaFire,
  FaEye,
  FaShoppingBag,
} from "react-icons/fa";

function CategoryPage() {

  const navigate =
    useNavigate();

  const { category } =
    useParams();

  const [products, setProducts] =
    useState([]);

  // CATEGORY DATA

  const categoryData = {

    clothing: {

      title:"Clothing",

      subtitle:
        "Luxury outfits & fashion",

      image:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop",

    },

    electronics: {

      title:"Electronics",

      subtitle:
        "Latest gadgets collection",

      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",

    },

    shoes: {

      title:"Shoes",

      subtitle:
        "Premium sneaker drops",

      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",

    },

    watch: {

      title:"Luxury Watches",

      subtitle:
        "Elegant premium timepieces",

      image:
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1200&auto=format&fit=crop",

    },

  };

  const current =
    categoryData[category];

  // FETCH PRODUCTS

  useEffect(() => {

    const fetchProducts =
      async () => {

        try {

          const res =
            await API.get(
              "/products"
            );

          // FIXED FILTER

          const filtered =
            res.data.filter(
              (p) =>

                p.category
                  ?.trim()
                  ?.toLowerCase() ===

                category
                  ?.trim()
                  ?.toLowerCase()
            );

          setProducts(filtered);

        } catch (err) {

          console.log(err);

        }

      };

    fetchProducts();

  }, [category]);

  return (
    <>
      <style>{`

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:'Poppins',sans-serif;
        }

        body{
          background:#070b14;
        }

        .page{
          min-height:100vh;
          padding:30px;

          color:white;

          background:
            radial-gradient(circle at top left, rgba(0,212,255,0.15), transparent 30%),
            radial-gradient(circle at top right, rgba(255,0,150,0.12), transparent 30%),
            linear-gradient(135deg,#070b14,#111827,#0f172a);
        }

        /* TOPBAR */

        .topbar{
          display:flex;
          justify-content:space-between;
          align-items:center;

          margin-bottom:40px;

          flex-wrap:wrap;

          gap:20px;
        }

        .back-btn{
          display:flex;
          align-items:center;
          gap:10px;

          padding:14px 22px;

          border:none;

          border-radius:16px;

          cursor:pointer;

          color:white;

          font-weight:600;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #2563eb,
            #9333ea
          );
        }

        .title{
          font-size:56px;
          font-weight:700;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #ff00aa
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        /* HERO */

        .hero{
          position:relative;

          height:340px;

          overflow:hidden;

          border-radius:34px;

          margin-bottom:45px;
        }

        .hero img{
          width:100%;
          height:100%;

          object-fit:cover;
        }

        .overlay{
          position:absolute;
          inset:0;

          background:linear-gradient(
            90deg,
            rgba(0,0,0,0.88),
            rgba(0,0,0,0.2)
          );
        }

        .hero-content{
          position:absolute;

          top:50%;
          left:50px;

          transform:translateY(-50%);

          z-index:2;
        }

        .hero-badge{
          display:inline-flex;
          align-items:center;
          gap:8px;

          padding:10px 18px;

          border-radius:30px;

          margin-bottom:20px;

          background:linear-gradient(
            45deg,
            #ff0066,
            #ff4d4f
          );
        }

        .hero-content h1{
          font-size:68px;

          margin-bottom:15px;
        }

        .hero-content p{
          max-width:520px;

          line-height:1.8;

          color:#d1d5db;
        }

        /* GRID */

        .grid{
          display:grid;

          grid-template-columns:
          repeat(auto-fit,minmax(300px,1fr));

          gap:26px;
        }

        /* CARD */

        .card{
          overflow:hidden;

          border-radius:30px;

          background:
          rgba(255,255,255,0.05);

          border:
          1px solid rgba(255,255,255,0.08);

          transition:.4s;

          position:relative;
        }

        .card:hover{
          transform:translateY(-10px);
        }

        .wishlist{
          position:absolute;

          top:16px;
          right:16px;

          width:46px;
          height:46px;

          border-radius:50%;

          display:flex;
          justify-content:center;
          align-items:center;

          background:
          rgba(0,0,0,0.5);

          z-index:2;

          backdrop-filter:blur(10px);
        }

        .img-box{
          height:280px;
          overflow:hidden;
        }

        .img-box img{
          width:100%;
          height:100%;

          object-fit:cover;

          transition:.5s;
        }

        .card:hover img{
          transform:scale(1.12);
        }

        .card-content{
          padding:22px;
        }

        .badge{
          display:inline-flex;
          align-items:center;
          gap:6px;

          padding:6px 12px;

          border-radius:20px;

          font-size:12px;

          margin-bottom:14px;

          background:
          rgba(0,212,255,0.12);

          color:white;
        }

        .card h2{
          color:white;

          margin-bottom:10px;
        }

        .desc{
          color:#cbd5e1;

          line-height:1.7;

          min-height:48px;
        }

        .price-row{
          display:flex;
          justify-content:space-between;
          align-items:center;

          margin:18px 0;
        }

        .price{
          font-size:32px;
          font-weight:700;
        }

        .rating{
          display:flex;
          align-items:center;
          gap:5px;

          color:#facc15;
        }

        .actions{
          display:flex;
          gap:12px;
        }

        .add,
        .view{
          flex:1;

          padding:14px;

          border:none;

          border-radius:14px;

          cursor:pointer;

          color:white;

          font-weight:600;
        }

        .add{
          background:linear-gradient(
            45deg,
            #00d4ff,
            #2563eb,
            #9333ea
          );
        }

        .view{
          background:
          rgba(255,255,255,0.08);
        }

        /* EMPTY */

        .empty{
          text-align:center;

          padding:100px 20px;
        }

        .empty h2{
          font-size:46px;

          margin-bottom:12px;
        }

        .empty p{
          color:#cbd5e1;
        }

        .empty-icon{
          font-size:80px;

          margin-bottom:20px;

          color:#00d4ff;
        }

        @media(max-width:900px){

          .hero-content h1{
            font-size:46px;
          }

          .title{
            font-size:42px;
          }

        }

      `}</style>

      <div className="page">

        {/* TOPBAR */}

        <div className="topbar">

          <button
            className="back-btn"
            onClick={() =>
              navigate("/")
            }
          >

            <FaArrowLeft />

            Back Home

          </button>

          <div className="title">

            {current?.title}

          </div>

        </div>

        {/* HERO */}

        <div className="hero">

          <div className="overlay"></div>

          <div className="hero-content">

            <div className="hero-badge">

              <FaFire />

              TRENDING COLLECTION

            </div>

            <h1>
              {current?.title}
            </h1>

            <p>
              {current?.subtitle}
            </p>

          </div>

          <img
            src={current?.image}
            alt={current?.title}
          />

        </div>

        {/* PRODUCTS */}

        {products.length === 0 ? (

          <div className="empty">

            <div className="empty-icon">

              <FaShoppingBag />

            </div>

            <h2>
              No Products Found
            </h2>

            <p>
              Seller has not added
              products yet.
            </p>

          </div>

        ) : (

          <div className="grid">

            {products.map((p) => (

              <div
                className="card"
                key={p._id}
              >

                {/* HEART */}

                <div className="wishlist">

                  <FaHeart />

                </div>

                {/* IMAGE */}

                <div className="img-box">

                  <img
                    src={`http://localhost:5000${p.image}`}
                    alt={p.name}
                  />

                </div>

                {/* CONTENT */}

                <div className="card-content">

                  <div className="badge">

                    <FaBolt />

                    Trending Product

                  </div>

                  <h2>
                    {p.name}
                  </h2>

                  <p className="desc">

                    {p.description}

                  </p>

                  <div className="price-row">

                    <div className="price">

                      ₹{p.price}

                    </div>

                    <div className="rating">

                      <FaStar />

                      4.9

                    </div>

                  </div>

                  {/* BUTTONS */}

                  <div className="actions">

                    <button
                      className="add"
                      onClick={() =>
                        addToCart(p)
                      }
                    >

                      <FaCartPlus />

                      {" "}
                      Add To Cart

                    </button>

                    <button
                      className="view"
                      onClick={() =>
                        navigate(
                          `/product/${p._id}`
                        )
                      }
                    >

                      <FaEye />

                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </>
  );
}

export default CategoryPage;