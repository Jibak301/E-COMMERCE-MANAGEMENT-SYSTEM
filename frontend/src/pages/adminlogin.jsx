// SEXY UPGRADED ADMIN LOGIN PAGE

// src/pages/AdminLogin.jsx

import React, {
  useState,
} from "react";

import API from "../api/api";

import {
  FaUserShield,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaShieldAlt,
  FaArrowRight,
  FaGem,
  FaChartLine,
  FaUsers,
  FaBoxes,
  FaCrown,
  FaRocket,
  FaFire,
} from "react-icons/fa";

function AdminLogin() {

  const [form, setForm] =
    useState({});

  const [loading, setLoading] =
    useState(false);

  const [show, setShow] =
    useState(false);

  // LOGIN

  const login = async () => {

    try {

      if (
        !form.email ||
        !form.password
      ) {

        alert(
          "Fill all fields"
        );

        return;

      }

      setLoading(true);

      const res =
        await API.post(
          "/auth/login",
          form
        );

      if (
        res.data.user.role !==
        "admin"
      ) {

        alert(
          "❌ Not an admin account"
        );

        return;

      }

      localStorage.setItem(
        "user",
        JSON.stringify(
          res.data.user
        )
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      window.location.href =
        "/admin";

    } catch (err) {

      alert(
        err.response?.data?.msg ||
        "Login failed"
      );

    } finally {

      setLoading(false);

    }

  };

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
          background:#030712;
          overflow:hidden;
        }

        .page{
          min-height:100vh;

          position:relative;

          display:grid;

          grid-template-columns:
          1.1fr 1fr;

          overflow:hidden;

          color:white;

          background:
            radial-gradient(circle at top left, rgba(255,0,100,0.22), transparent 28%),
            radial-gradient(circle at bottom right, rgba(0,212,255,0.18), transparent 28%),
            linear-gradient(
              135deg,
              #030712,
              #0f172a,
              #111827
            );
        }

        /* ANIMATED GRID */

        .grid-bg{
          position:absolute;
          inset:0;

          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);

          background-size:50px 50px;

          mask-image:
          linear-gradient(to bottom,
          transparent,
          black);

          animation:
          moveGrid 20s linear infinite;
        }

        @keyframes moveGrid{

          from{
            transform:translateY(0);
          }

          to{
            transform:translateY(50px);
          }

        }

        /* GLOW */

        .glow{
          position:absolute;

          width:500px;
          height:500px;

          border-radius:50%;

          filter:blur(140px);

          opacity:.28;
        }

        .g1{
          background:#ff0055;

          top:-200px;
          left:-150px;
        }

        .g2{
          background:#00d4ff;

          bottom:-200px;
          right:-150px;
        }

        /* LEFT */

        .left{
          position:relative;

          z-index:2;

          display:flex;
          flex-direction:column;
          justify-content:center;

          padding:80px;
        }

        .badge{
          display:inline-flex;
          align-items:center;
          gap:10px;

          width:max-content;

          padding:12px 22px;

          border-radius:40px;

          margin-bottom:30px;

          background:
          linear-gradient(
            45deg,
            #ff004c,
            #7c3aed
          );

          box-shadow:
          0 0 25px rgba(255,0,100,0.4);
        }

        .left h1{
          font-size:88px;

          line-height:1;

          margin-bottom:24px;

          letter-spacing:-3px;
        }

        .left h1 span{
          background:linear-gradient(
            45deg,
            #ff004c,
            #00d4ff,
            #9333ea
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .left p{
          color:#cbd5e1;

          line-height:2;

          max-width:620px;

          margin-bottom:35px;

          font-size:17px;
        }

        .features{
          display:flex;
          flex-wrap:wrap;

          gap:18px;
        }

        .feature{
          display:flex;
          align-items:center;
          gap:10px;

          padding:16px 22px;

          border-radius:20px;

          background:
          rgba(255,255,255,0.06);

          border:
          1px solid rgba(255,255,255,0.08);

          backdrop-filter:blur(14px);

          transition:.3s;
        }

        .feature:hover{
          transform:translateY(-6px);
        }

        /* RIGHT */

        .right{
          position:relative;

          z-index:2;

          display:flex;
          justify-content:center;
          align-items:center;

          padding:40px;
        }

        .glass{
          width:100%;
          max-width:520px;

          padding:45px;

          border-radius:38px;

          background:
          rgba(255,255,255,0.06);

          border:
          1px solid rgba(255,255,255,0.08);

          backdrop-filter:blur(22px);

          box-shadow:
            0 0 60px rgba(0,0,0,0.4),
            inset 0 0 30px rgba(255,255,255,0.02);

          animation:
          fadeUp .5s ease;
        }

        @keyframes fadeUp{

          from{
            opacity:0;
            transform:translateY(30px);
          }

          to{
            opacity:1;
            transform:translateY(0);
          }

        }

        .logo{
          display:flex;
          align-items:center;
          gap:12px;

          margin-bottom:25px;

          font-size:38px;
          font-weight:700;

          background:linear-gradient(
            45deg,
            #ff004c,
            #00d4ff
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .glass h2{
          font-size:48px;

          margin-bottom:10px;
        }

        .sub{
          color:#cbd5e1;

          margin-bottom:35px;

          line-height:1.8;
        }

        /* INPUT */

        .input-box{
          margin-bottom:24px;
        }

        .input-box label{
          display:block;

          margin-bottom:10px;

          color:#e2e8f0;

          font-weight:500;
        }

        .input{
          position:relative;
        }

        .input input{
          width:100%;

          padding:18px 18px 18px 58px;

          border:none;

          outline:none;

          border-radius:20px;

          color:white;

          font-size:15px;

          background:
          rgba(255,255,255,0.07);

          border:
          1px solid rgba(255,255,255,0.06);

          transition:.3s;
        }

        .input input:focus{
          border:
          1px solid #00d4ff;

          box-shadow:
          0 0 20px rgba(0,212,255,0.25);
        }

        .icon{
          position:absolute;

          left:20px;
          top:50%;

          transform:translateY(-50%);

          color:#67e8f9;
        }

        .eye{
          position:absolute;

          right:20px;
          top:50%;

          transform:translateY(-50%);

          cursor:pointer;

          color:#dbeafe;
        }

        /* BUTTON */

        .submit{
          width:100%;

          padding:18px;

          border:none;

          border-radius:20px;

          cursor:pointer;

          color:white;

          font-size:16px;
          font-weight:700;

          margin-top:10px;

          background:linear-gradient(
            45deg,
            #ff004c,
            #7c3aed,
            #00d4ff
          );

          transition:.35s;

          box-shadow:
          0 10px 30px rgba(124,58,237,0.4);
        }

        .submit:hover{
          transform:
          translateY(-4px)
          scale(1.02);
        }

        .security{
          margin-top:24px;

          display:flex;
          align-items:center;
          justify-content:center;
          gap:10px;

          color:#94a3b8;

          font-size:14px;
        }

        @media(max-width:1000px){

          .page{
            grid-template-columns:1fr;
          }

          .left{
            display:none;
          }

          .glass{
            padding:35px;
          }

        }

      `}</style>

      <div className="page">

        <div className="grid-bg"></div>

        <div className="glow g1"></div>

        <div className="glow g2"></div>

        {/* LEFT */}

        <div className="left">

          <div className="badge">

            <FaCrown />

            ELITE ADMIN PANEL

          </div>

          <h1>

            Rule The
            <span> Marketplace </span>

          </h1>

          <p>
            Monitor sellers, manage
            products, track orders and
            analyze marketplace growth
            with a premium futuristic
            admin control center.
          </p>

          <div className="features">

            <div className="feature">

              <FaUsers />

              Seller Management

            </div>

            <div className="feature">

              <FaBoxes />

              Product Control

            </div>

            <div className="feature">

              <FaChartLine />

              Revenue Analytics

            </div>

            <div className="feature">

              <FaFire />

              Live Marketplace

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="right">

          <div className="glass">

            <div className="logo">

              <FaGem />

              Admin Elite

            </div>

            <h2>
              Admin Login
            </h2>

            <p className="sub">
              Secure access to premium
              marketplace control center.
            </p>

            {/* EMAIL */}

            <div className="input-box">

              <label>
                Admin Email
              </label>

              <div className="input">

                <FaUserShield className="icon" />

                <input
                  type="email"
                  placeholder="Enter admin email"
                  onChange={(e) =>
                    setForm({

                      ...form,

                      email:
                        e.target.value,

                    })
                  }
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div className="input-box">

              <label>
                Password
              </label>

              <div className="input">

                <FaLock className="icon" />

                <input
                  type={
                    show
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter password"
                  onChange={(e) =>
                    setForm({

                      ...form,

                      password:
                        e.target.value,

                    })
                  }
                />

                <div
                  className="eye"
                  onClick={() =>
                    setShow(!show)
                  }
                >

                  {show
                    ? <FaEyeSlash />
                    : <FaEye />}

                </div>

              </div>

            </div>

            {/* BUTTON */}

            <button
              className="submit"
              onClick={login}
            >

              {loading
                ? "Accessing..."
                : (
                  <>
                    Access Dashboard
                    {" "}
                    <FaArrowRight />
                  </>
                )}

            </button>

            <div className="security">

              <FaShieldAlt />

              Secure Admin Authentication

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default AdminLogin;