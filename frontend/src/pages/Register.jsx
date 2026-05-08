// SEXY FUTURISTIC REGISTER PAGE
// src/pages/Register.jsx

import React, {
  useState,
} from "react";

import API from "../api/api";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaStore,
  FaUpload,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaGem,
  FaRocket,
  FaCrown,
  FaShieldAlt,
} from "react-icons/fa";

function Register() {

  const [role, setRole] =
    useState("customer");

  const [form, setForm] =
    useState({});

  const [file, setFile] =
    useState(null);

  const [show, setShow] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  // REGISTER

  const register = async () => {

    if (
      !form.name ||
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

      // SELLER REGISTER

      if (
        role === "seller"
      ) {

        const data =
          new FormData();

        data.append(
          "name",
          form.name
        );

        data.append(
          "email",
          form.email
        );

        data.append(
          "password",
          form.password
        );

        data.append(
          "gstNumber",
          form.gstNumber
        );

        data.append(
          "gstImage",
          file
        );

        await API.post(
          "/auth/seller-register",
          data
        );

        alert(
          "Seller Registered 🚀"
        );

      } else {

        // CUSTOMER REGISTER

        await API.post(
          "/auth/register",
          {

            name:
              form.name,

            email:
              form.email,

            password:
              form.password,

          }
        );

        alert(
          "Registered Successfully 🚀"
        );

      }

      window.location.href =
        "/login";

    } catch (err) {

      alert(
        err.response?.data?.msg ||
        "Registration Failed"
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
          font-family:Poppins;
        }

        body{
          background:#020617;
          overflow-x:hidden;
        }

        .register{

          min-height:100vh;

          display:grid;

          grid-template-columns:
          1.1fr 1fr;

          background:
          radial-gradient(circle at top left,#00d4ff33,transparent 30%),
          radial-gradient(circle at bottom right,#ff006633,transparent 30%),
          linear-gradient(
            135deg,
            #020617,
            #0f172a,
            #111827
          );

          position:relative;

          overflow:hidden;
        }

        /* GRID */

        .grid-bg{

          position:absolute;
          inset:0;

          background-image:
            linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px);

          background-size:50px 50px;

          animation:
          move 20s linear infinite;
        }

        @keyframes move{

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

          width:450px;
          height:450px;

          border-radius:50%;

          filter:blur(120px);

          opacity:.25;
        }

        .g1{
          background:#00d4ff;
          top:-120px;
          left:-120px;
        }

        .g2{
          background:#ff0066;
          bottom:-120px;
          right:-120px;
        }

        /* LEFT */

        .left{

          position:relative;
          z-index:5;

          display:flex;
          flex-direction:column;
          justify-content:center;

          padding:80px;

          color:white;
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
            #00d4ff,
            #7c3aed
          );
        }

        .left h1{

          font-size:82px;

          line-height:1;

          margin-bottom:25px;
        }

        .left h1 span{

          background:
          linear-gradient(
            45deg,
            #00d4ff,
            #ff0066
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .left p{

          color:#cbd5e1;

          line-height:2;

          max-width:600px;

          margin-bottom:35px;

          font-size:17px;
        }

        .features{

          display:flex;
          gap:18px;

          flex-wrap:wrap;
        }

        .feature{

          padding:14px 22px;

          border-radius:18px;

          background:
          rgba(255,255,255,.05);

          border:
          1px solid rgba(255,255,255,.08);

          display:flex;
          align-items:center;
          gap:10px;

          color:white;
        }

        /* RIGHT */

        .right{

          position:relative;
          z-index:5;

          display:flex;
          justify-content:center;
          align-items:center;

          padding:40px;
        }

        .card{

          width:100%;
          max-width:520px;

          padding:45px;

          border-radius:35px;

          background:
          rgba(255,255,255,.06);

          border:
          1px solid rgba(255,255,255,.08);

          backdrop-filter:blur(22px);

          box-shadow:
          0 0 50px rgba(0,0,0,.4);
        }

        .logo{

          display:flex;
          align-items:center;
          gap:12px;

          margin-bottom:25px;

          font-size:40px;
          font-weight:700;

          background:
          linear-gradient(
            45deg,
            #00d4ff,
            #ff0066
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .card h2{

          font-size:46px;

          color:white;

          margin-bottom:10px;
        }

        .sub{

          color:#cbd5e1;

          line-height:1.8;

          margin-bottom:30px;
        }

        /* ROLE */

        .role-select{

          width:100%;

          padding:18px;

          border:none;

          outline:none;

          border-radius:20px;

          margin-bottom:22px;

          color:white;

          background:
          rgba(255,255,255,.06);

          border:
          1px solid rgba(255,255,255,.08);
        }

        option{
          background:#111827;
        }

        /* INPUT */

        .input-box{
          margin-bottom:22px;
        }

        .label{
          display:block;

          margin-bottom:10px;

          color:#e2e8f0;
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
          rgba(255,255,255,.06);

          border:
          1px solid rgba(255,255,255,.08);
        }

        .input input:focus{

          border:
          1px solid #00d4ff;

          box-shadow:
          0 0 20px rgba(0,212,255,.3);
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

          color:white;
        }

        /* FILE */

        .file{

          padding:18px;

          border-radius:20px;

          background:
          rgba(255,255,255,.06);

          border:
          1px dashed rgba(255,255,255,.2);

          color:white;
        }

        /* BUTTON */

        .btn{

          width:100%;

          padding:18px;

          border:none;

          border-radius:20px;

          cursor:pointer;

          color:white;

          font-size:16px;
          font-weight:700;

          margin-top:10px;

          background:
          linear-gradient(
            45deg,
            #00d4ff,
            #7c3aed,
            #ff0066
          );

          transition:.35s;
        }

        .btn:hover{

          transform:
          translateY(-4px)
          scale(1.02);

          box-shadow:
          0 15px 35px rgba(124,58,237,.4);
        }

        .bottom{

          text-align:center;

          margin-top:24px;

          color:#94a3b8;
        }

        .bottom a{

          color:#00d4ff;

          text-decoration:none;

          font-weight:600;
        }

        @media(max-width:1000px){

          .register{
            grid-template-columns:1fr;
          }

          .left{
            display:none;
          }

          .card{
            padding:35px;
          }

        }

      `}</style>

      <div className="register">

        <div className="grid-bg"></div>

        <div className="glow g1"></div>

        <div className="glow g2"></div>

        {/* LEFT */}

        <div className="left">

          <div className="badge">

            <FaRocket />

            FUTURE MARKETPLACE

          </div>

          <h1>

            Create Your
            <span> Account </span>

          </h1>

          <p>

            Join the premium futuristic
            marketplace for luxury
            shopping, selling and
            next-generation commerce.

          </p>

          <div className="features">

            <div className="feature">

              <FaGem />

              Premium UI

            </div>

            <div className="feature">

              <FaCrown />

              Luxury Shopping

            </div>

            <div className="feature">

              <FaShieldAlt />

              Secure Account

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="right">

          <div className="card">

            <div className="logo">

              <FaGem />

              ShopX

            </div>

            <h2>
              Register
            </h2>

            <p className="sub">

              Create your account and
              access the futuristic
              shopping experience.

            </p>

            {/* ROLE */}

            <select
              className="role-select"
              onChange={(e)=>
                setRole(
                  e.target.value
                )
              }
            >

              <option value="customer">
                Customer Account
              </option>

              <option value="seller">
                Seller Account
              </option>

            </select>

            {/* NAME */}

            <div className="input-box">

              <label className="label">
                Full Name
              </label>

              <div className="input">

                <FaUser className="icon" />

                <input
                  placeholder="Enter name"
                  onChange={(e)=>
                    setForm({
                      ...form,
                      name:e.target.value,
                    })
                  }
                />

              </div>

            </div>

            {/* EMAIL */}

            <div className="input-box">

              <label className="label">
                Email Address
              </label>

              <div className="input">

                <FaEnvelope className="icon" />

                <input
                  type="email"
                  placeholder="Enter email"
                  onChange={(e)=>
                    setForm({
                      ...form,
                      email:e.target.value,
                    })
                  }
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div className="input-box">

              <label className="label">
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

                  onChange={(e)=>
                    setForm({
                      ...form,
                      password:e.target.value,
                    })
                  }
                />

                <div
                  className="eye"
                  onClick={()=>
                    setShow(!show)
                  }
                >

                  {show
                    ? <FaEyeSlash />
                    : <FaEye />
                  }

                </div>

              </div>

            </div>

            {/* SELLER EXTRA */}

            {role === "seller" && (

              <>

                <div className="input-box">

                  <label className="label">
                    GST Number
                  </label>

                  <div className="input">

                    <FaStore className="icon" />

                    <input
                      placeholder="Enter GST Number"

                      onChange={(e)=>
                        setForm({
                          ...form,
                          gstNumber:
                          e.target.value,
                        })
                      }
                    />

                  </div>

                </div>

                <div className="input-box">

                  <label className="label">
                    Upload GST Image
                  </label>

                  <div className="file">

                    <FaUpload />

                    {" "}

                    <input
                      type="file"

                      onChange={(e)=>
                        setFile(
                          e.target.files[0]
                        )
                      }
                    />

                  </div>

                </div>

              </>

            )}

            {/* BUTTON */}

            <button
              className="btn"
              onClick={register}
            >

              {loading
                ? "Creating..."
                : (
                  <>
                    Create Account
                    {" "}
                    <FaArrowRight />
                  </>
                )}

            </button>

            <div className="bottom">

              Already have account?

              {" "}

              <a href="/login">

                Login

              </a>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Register;