// src/pages/Home.jsx

import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaArrowRight,
  FaFire,
  FaBolt,
  FaCrown,
  FaStar,
  FaRobot,
  FaGem,
} from "react-icons/fa";

function Home() {

  const navigate = useNavigate();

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

        .home{
          min-height:100vh;
          padding:25px;

          color:white;

          background:
            radial-gradient(circle at top left, rgba(0,212,255,0.18), transparent 30%),
            radial-gradient(circle at top right, rgba(255,0,150,0.15), transparent 30%),
            linear-gradient(135deg,#070b14,#111827,#0f172a);
        }

        /* NAVBAR */

        .navbar{
          display:flex;
          justify-content:space-between;
          align-items:center;

          padding:18px 24px;

          border-radius:24px;

          background:
          rgba(255,255,255,0.05);

          border:
          1px solid rgba(255,255,255,0.08);

          margin-bottom:30px;

          backdrop-filter:blur(18px);
        }

        .logo{
          font-size:36px;
          font-weight:700;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #ff00aa
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .nav-right{
          display:flex;
          gap:15px;
        }

        .nav-btn{
          padding:12px 18px;

          border:none;

          border-radius:14px;

          cursor:pointer;

          color:white;

          font-weight:600;

          background:
          rgba(255,255,255,0.08);
        }

        /* HERO */

        .hero{
          display:grid;

          grid-template-columns:
          1.2fr 1fr;

          gap:35px;

          align-items:center;

          margin-bottom:40px;
        }

        .hero-text h1{
          font-size:78px;

          line-height:1.1;

          margin-bottom:20px;
        }

        .hero-text span{
          background:linear-gradient(
            45deg,
            #00d4ff,
            #ff00aa
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .hero-text p{
          color:#d1d5db;

          line-height:1.8;

          margin-bottom:25px;

          font-size:18px;

          max-width:650px;
        }

        .hero-buttons{
          display:flex;
          gap:15px;

          flex-wrap:wrap;
        }

        .hero-buttons button{
          padding:15px 28px;

          border:none;

          border-radius:16px;

          cursor:pointer;

          color:white;

          font-size:15px;
          font-weight:600;

          display:flex;
          align-items:center;
          gap:10px;
        }

        .primary-btn{
          background:linear-gradient(
            45deg,
            #00d4ff,
            #2563eb,
            #9333ea
          );
        }

        .secondary-btn{
          background:
          rgba(255,255,255,0.08);
        }

        .hero-image{
          position:relative;

          overflow:hidden;

          border-radius:32px;
        }

        .hero-image img{
          width:100%;
          height:100%;

          object-fit:cover;
        }

        .floating{
          position:absolute;

          bottom:25px;
          left:25px;

          padding:14px 18px;

          border-radius:18px;

          background:
          rgba(0,0,0,0.6);

          backdrop-filter:blur(10px);

          display:flex;
          align-items:center;
          gap:12px;
        }

        /* AI BANNER */

        .ai-banner{
          display:grid;

          grid-template-columns:
          1.2fr 1fr;

          gap:30px;

          align-items:center;

          padding:35px;

          margin-bottom:40px;

          border-radius:32px;

          overflow:hidden;

          background:linear-gradient(
            135deg,
            rgba(0,212,255,0.15),
            rgba(124,58,237,0.22)
          );

          border:
          1px solid rgba(255,255,255,0.08);
        }

        .ai-badge{
          display:inline-block;

          padding:8px 16px;

          border-radius:30px;

          margin-bottom:18px;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #7c3aed
          );

          font-size:13px;
          font-weight:600;
        }

        .ai-left h1{
          font-size:52px;

          margin-bottom:15px;
        }

        .ai-left p{
          color:#d1d5db;

          line-height:1.8;

          margin-bottom:25px;
        }

        .ai-stats{
          display:flex;
          gap:20px;

          flex-wrap:wrap;
        }

        .ai-box{
          min-width:140px;

          padding:18px;

          border-radius:20px;

          background:
          rgba(255,255,255,0.08);

          text-align:center;
        }

        .ai-box h2{
          font-size:32px;

          margin-bottom:8px;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #ff00aa
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .ai-right{
          overflow:hidden;

          border-radius:26px;
        }

        .ai-right img{
          width:100%;
          height:100%;

          object-fit:cover;
        }

        /* SALE */

        .sale{
          position:relative;

          height:340px;

          overflow:hidden;

          border-radius:32px;

          margin-bottom:40px;
        }

        .sale img{
          width:100%;
          height:100%;

          object-fit:cover;
        }

        .sale-overlay{
          position:absolute;
          inset:0;

          background:linear-gradient(
            90deg,
            rgba(0,0,0,0.85),
            rgba(0,0,0,0.2)
          );
        }

        .sale-content{
          position:absolute;

          top:50%;
          left:50px;

          transform:translateY(-50%);

          z-index:2;

          max-width:520px;
        }

        .sale-tag{
          display:inline-flex;
          align-items:center;
          gap:8px;

          padding:10px 18px;

          border-radius:30px;

          background:linear-gradient(
            45deg,
            #ff0066,
            #ff4d4f
          );

          margin-bottom:20px;
        }

        .sale-content h2{
          font-size:64px;

          margin-bottom:15px;
        }

        .sale-content p{
          line-height:1.8;

          margin-bottom:20px;
        }

        .sale-content button{
          padding:15px 24px;

          border:none;

          border-radius:14px;

          cursor:pointer;

          color:white;

          font-weight:600;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #7c3aed
          );
        }

        /* SECTION */

        .section-title{
          display:flex;
          align-items:center;
          gap:12px;

          font-size:42px;

          margin-bottom:25px;
        }

        /* CATEGORY */

        .categories{
          display:grid;

          grid-template-columns:
          repeat(auto-fit,minmax(260px,1fr));

          gap:24px;
        }

        .card{
          position:relative;

          overflow:hidden;

          height:320px;

          border-radius:28px;

          cursor:pointer;

          transition:.4s;
        }

        .card:hover{
          transform:translateY(-10px);
        }

        .card img{
          width:100%;
          height:100%;

          object-fit:cover;

          transition:.5s;
        }

        .card:hover img{
          transform:scale(1.12);
        }

        .overlay{
          position:absolute;
          inset:0;

          background:linear-gradient(
            to top,
            rgba(0,0,0,0.9),
            rgba(0,0,0,0.2)
          );

          display:flex;
          flex-direction:column;
          justify-content:flex-end;

          padding:25px;
        }

        .overlay h2{
          font-size:34px;

          margin-bottom:10px;
        }

        .overlay p{
          color:#d1d5db;

          margin-bottom:18px;
        }

        .shop-btn{
          display:inline-flex;
          align-items:center;
          gap:10px;

          width:max-content;

          padding:12px 18px;

          border-radius:14px;

          background:
          rgba(255,255,255,0.12);

          backdrop-filter:blur(10px);
        }

        @media(max-width:900px){

          .hero,
          .ai-banner{
            grid-template-columns:1fr;
          }

          .hero-text h1{
            font-size:48px;
          }

          .sale-content h2{
            font-size:42px;
          }

          .ai-left h1{
            font-size:38px;
          }

        }

      `}</style>

      <div className="home">

        {/* NAVBAR */}

        <div className="navbar">

          <div className="logo">
            ShopX AI
          </div>

          <div className="nav-right">

          </div>

        </div>

        {/* HERO */}

        <div className="hero">

          <div className="hero-text">

            <h1>
              Discover The
              <span> Future </span>
              Of Shopping
            </h1>

            <p>
              Luxury fashion, premium
              electronics, smart AI
              shopping and futuristic
              marketplace experiences.
            </p>

            <div className="hero-buttons">

              <button
                className="primary-btn"
              >
                Shop Now
                <FaArrowRight />
              </button>

              <button
                className="secondary-btn"
              >
                Explore Trends
              </button>

            </div>

          </div>

          <div className="hero-image">

            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
              alt="hero"
            />

            <div className="floating">

              <FaStar />

              Premium Marketplace

            </div>

          </div>

        </div>


        {/* SALE */}

        <div className="sale">

          <div className="sale-overlay"></div>

          <div className="sale-content">

            <div className="sale-tag">

              <FaFire />

              SALE IS LIVE

            </div>

            <h2>
              Mega Fashion Sale
            </h2>

            <p>
              Up to 70% OFF on luxury
              clothing, electronics,
              sneakers and premium
              watches.
            </p>

            <button>
              Explore Deals
            </button>

          </div>

          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop"
            alt="sale"
          />

        </div>

        {/* CATEGORY */}

        <h2 className="section-title">

          <FaGem />

          Explore Categories

        </h2>

        <div className="categories">

          {/* CLOTHING */}

          <div
            className="card"
            onClick={() =>
              navigate(
                "/category/clothing"
              )
            }
          >

            <img
              src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop"
              alt="clothing"
            />

            <div className="overlay">

              <h2>
                Clothing
              </h2>

              <p>
                Luxury outfits &
                fashion
              </p>

              <div className="shop-btn">

                Shop Now

                <FaArrowRight />

              </div>

            </div>

          </div>

          {/* ELECTRONICS */}

          <div
            className="card"
            onClick={() =>
              navigate(
                "/category/electronics"
              )
            }
          >

            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop"
              alt="electronics"
            />

            <div className="overlay">

              <h2>
                Electronics
              </h2>

              <p>
                Latest gadgets
                collection
              </p>

              <div className="shop-btn">

                Shop Now

                <FaArrowRight />

              </div>

            </div>

          </div>

          {/* SHOES */}

          <div
            className="card"
            onClick={() =>
              navigate(
                "/category/shoes"
              )
            }
          >

            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
              alt="shoes"
            />

            <div className="overlay">

              <h2>
                Shoes
              </h2>

              <p>
                Premium sneaker
                drops
              </p>

              <div className="shop-btn">

                Shop Now

                <FaArrowRight />

              </div>

            </div>

          </div>

          {/* WATCH */}

          <div
            className="card"
            onClick={() =>
              navigate(
                "/category/watch"
              )
            }
          >

            <img
              src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1200&auto=format&fit=crop"
              alt="watch"
            />

            <div className="overlay">

              <h2>
                Luxury Watches
              </h2>

              <p>
                Elegant premium
                timepieces
              </p>

              <div className="shop-btn">

                Shop Now

                <FaArrowRight />

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Home;