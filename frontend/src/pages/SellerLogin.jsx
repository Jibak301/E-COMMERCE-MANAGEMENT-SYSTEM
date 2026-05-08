// src/pages/SellerLogin.jsx

import React, {
  useState,
} from "react";

import API from "../api/api";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaStore,
  FaRocket,
  FaChartLine,
  FaBoxes,
  FaArrowRight,
  FaGem,
  FaCrown,
} from "react-icons/fa";

function SellerLogin() {

  const [form, setForm] =
    useState({});

  const [show, setShow] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  // LOGIN

  const login = async () => {

    if (
      !form.email ||
      !form.password
    ) {

      alert(
        "Fill all fields"
      );

      return;

    }

    try {

      setLoading(true);

      const res =
        await API.post(
          "/auth/login",
          form
        );

      const user =
        res.data.user;

      // NOT SELLER

      if (
        user.role !==
        "seller"
      ) {

        alert(
          "❌ Not a seller account"
        );

        return;

      }

      // SUCCESS

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      window.location.href =
        "/seller";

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
          background:#070b14;
        }

        .page{
          min-height:100vh;

          display:grid;

          grid-template-columns:
          1fr 1fr;

          overflow:hidden;

          color:white;

          background:
            radial-gradient(circle at top left, rgba(0,255,174,0.18), transparent 30%),
            radial-gradient(circle at top right, rgba(0,212,255,0.15), transparent 30%),
            linear-gradient(135deg,#070b14,#111827,#0f172a);
        }

        /* LEFT */

        .left{
          position:relative;

          display:flex;
          flex-direction:column;
          justify-content:center;

          padding:70px;
        }

        .badge{
          display:inline-flex;
          align-items:center;
          gap:10px;

          width:max-content;

          padding:10px 18px;

          border-radius:30px;

          margin-bottom:25px;

          background:linear-gradient(
            45deg,
            #00ffae,
            #00d4ff
          );

          color:black;

          font-weight:600;
        }

        .left h1{
          font-size:72px;

          line-height:1.1;

          margin-bottom:22px;
        }

        .left h1 span{
          background:linear-gradient(
            45deg,
            #00ffae,
            #00d4ff
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .left p{
          color:#cbd5e1;

          line-height:1.9;

          max-width:560px;

          margin-bottom:30px;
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

          padding:14px 18px;

          border-radius:18px;

          background:
          rgba(255,255,255,0.08);
        }

        /* RIGHT */

        .right{
          display:flex;
          justify-content:center;
          align-items:center;

          padding:40px;
        }

        .glass{
          width:100%;
          max-width:500px;

          padding:42px;

          border-radius:34px;

          background:
          rgba(255,255,255,0.05);

          border:
          1px solid rgba(255,255,255,0.08);

          backdrop-filter:blur(20px);

          box-shadow:
          0 0 40px rgba(0,0,0,0.3);
        }

        .logo{
          display:flex;
          align-items:center;
          gap:12px;

          margin-bottom:25px;

          font-size:34px;
          font-weight:700;

          background:linear-gradient(
            45deg,
            #00ffae,
            #00d4ff
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .glass h2{
          font-size:42px;

          margin-bottom:10px;
        }

        .sub{
          color:#cbd5e1;

          margin-bottom:30px;
        }

        /* INPUT */

        .input-box{
          margin-bottom:22px;
        }

        .input-box label{
          display:block;

          margin-bottom:10px;

          color:#dbeafe;
        }

        .input{
          position:relative;
        }

        .input input{
          width:100%;

          padding:16px 18px 16px 55px;

          border:none;

          outline:none;

          border-radius:18px;

          color:white;

          font-size:15px;

          background:
          rgba(255,255,255,0.08);
        }

        .icon{
          position:absolute;

          left:18px;
          top:50%;

          transform:translateY(-50%);

          color:#00ffae;
        }

        .eye{
          position:absolute;

          right:18px;
          top:50%;

          transform:translateY(-50%);

          cursor:pointer;

          color:#dbeafe;
        }

        /* BUTTON */

        .submit{
          width:100%;

          padding:16px;

          border:none;

          border-radius:18px;

          cursor:pointer;

          color:black;

          font-size:16px;
          font-weight:700;

          margin-top:10px;

          background:linear-gradient(
            45deg,
            #00ffae,
            #00d4ff
          );

          transition:.3s;
        }

        .submit:hover{
          transform:translateY(-3px);
        }

        /* BOTTOM */

        .bottom{
          text-align:center;

          margin-top:25px;

          color:#cbd5e1;
        }

        .bottom span{
          color:#00ffae;

          cursor:pointer;

          font-weight:600;
        }

        /* GLOW */

        .glow{
          position:absolute;

          width:350px;
          height:350px;

          border-radius:50%;

          filter:blur(120px);

          opacity:.25;
        }

        .g1{
          background:#00ffae;

          top:-100px;
          left:-100px;
        }

        .g2{
          background:#00d4ff;

          bottom:-100px;
          right:-100px;
        }

        @media(max-width:900px){

          .page{
            grid-template-columns:1fr;
          }

          .left{
            display:none;
          }

          .glass{
            padding:30px;
          }

        }

      `}</style>

      <div className="page">

        {/* GLOW */}

        <div className="glow g1"></div>

        <div className="glow g2"></div>

        {/* LEFT */}

        <div className="left">

          <div className="badge">

            <FaRocket />

            SELLER MARKETPLACE

          </div>

          <h1>

            Grow Your
            <span> Business </span>

          </h1>

          <p>
            Manage products, track
            orders and grow your
            premium online business
            with powerful seller tools.
          </p>

          <div className="features">

            <div className="feature">

              <FaBoxes />

              Product Management

            </div>

            <div className="feature">

              <FaChartLine />

              Sales Analytics

            </div>

            <div className="feature">

              <FaCrown />

              Premium Seller

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="right">

          <div className="glass">

            <div className="logo">

              <FaGem />

              Seller PRO

            </div>

            <h2>
              Seller Login
            </h2>

            <p className="sub">
              Access your seller
              dashboard and manage
              your marketplace.
            </p>

            {/* EMAIL */}

            <div className="input-box">

              <label>
                Seller Email
              </label>

              <div className="input">

                <FaEnvelope className="icon" />

                <input
                  type="email"
                  placeholder="Enter seller email"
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
                ? "Logging in..."
                : (
                  <>
                    Login As Seller
                    {" "}
                    <FaArrowRight />
                  </>
                )}

            </button>

            {/* BOTTOM */}

            <div className="bottom">

              New Seller?
              {" "}

              <span
                onClick={() =>
                  (window.location.href =
                    "/register")
                }
              >

                Create Account

              </span>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default SellerLogin;