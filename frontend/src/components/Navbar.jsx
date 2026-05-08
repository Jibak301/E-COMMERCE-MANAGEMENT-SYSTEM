// src/components/Navbar.jsx

import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  FaShoppingCart,
  FaUser,
  FaStore,
  FaUserShield,
  FaSignOutAlt,
  FaSun,
  FaMoon,
  FaBoxOpen,
  FaBars,
  FaTimes,
  FaFire,
  FaGem,
} from "react-icons/fa";

import { getCart } from "../utils/cart";

function Navbar() {

  const [count, setCount] =
    useState(getCart().length);

  const [open, setOpen] =
    useState(false);

  const [authOpen, setAuthOpen] =
    useState(false);

  const [mobile, setMobile] =
    useState(false);

  const [theme, setTheme] =
    useState(
      localStorage.getItem("theme")
      || "dark"
    );

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const menuRef = useRef();

  const authRef = useRef();

  // CART SYNC

  useEffect(() => {

    const sync = () =>
      setCount(getCart().length);

    window.addEventListener(
      "cartUpdated",
      sync
    );

    return () =>
      window.removeEventListener(
        "cartUpdated",
        sync
      );

  }, []);

  // THEME

  useEffect(() => {

    document.documentElement
      .setAttribute(
        "data-theme",
        theme
      );

    localStorage.setItem(
      "theme",
      theme
    );

  }, [theme]);

  // OUTSIDE CLICK

  useEffect(() => {

    const handleClick = (e) => {

      if (
        menuRef.current &&
        !menuRef.current.contains(
          e.target
        )
      ) {
        setOpen(false);
      }

      if (
        authRef.current &&
        !authRef.current.contains(
          e.target
        )
      ) {
        setAuthOpen(false);
      }

    };

    window.addEventListener(
      "click",
      handleClick
    );

    return () =>
      window.removeEventListener(
        "click",
        handleClick
      );

  }, []);

  // LOGOUT

  const logout = () => {

    localStorage.clear();

    window.location.href = "/";

  };

  // THEME

  const toggleTheme = () => {

    setTheme(
      theme === "dark"
        ? "light"
        : "dark"
    );

  };

  const avatarLetter =
    user?.name
      ?.charAt(0)
      ?.toUpperCase() || "U";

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
          padding-top:90px;
          background:#070b14;
        }

        .nav{
          position:fixed;

          top:0;
          left:0;

          width:100%;

          z-index:9999;

          display:flex;
          justify-content:space-between;
          align-items:center;

          padding:18px 35px;

          background:
          rgba(10,10,20,0.72);

          backdrop-filter:blur(18px);

          border-bottom:
          1px solid rgba(255,255,255,0.08);
        }

        /* LOGO */

        .logo{
          display:flex;
          align-items:center;
          gap:12px;

          font-size:34px;
          font-weight:700;

          cursor:pointer;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #ff00aa
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .logo-icon{
          color:#00d4ff;
        }

        /* LINKS */

        .links{
          display:flex;
          align-items:center;
          gap:16px;
        }

        .nav-link,
        .btn{
          position:relative;

          display:flex;
          align-items:center;
          gap:8px;

          padding:12px 16px;

          border-radius:14px;

          cursor:pointer;

          color:white;

          text-decoration:none;

          font-weight:500;

          transition:.3s;
        }

        .nav-link:hover,
        .btn:hover{
          background:
          rgba(255,255,255,0.08);
        }

        /* CART */

        .cart{
          position:relative;
        }

        .cart-count{
          position:absolute;

          top:-6px;
          right:-6px;

          width:22px;
          height:22px;

          border-radius:50%;

          background:linear-gradient(
            45deg,
            #ff0066,
            #ff4d4f
          );

          display:flex;
          align-items:center;
          justify-content:center;

          font-size:11px;
          font-weight:700;
        }

        /* THEME */

        .theme-btn{
          width:46px;
          height:46px;

          border-radius:50%;

          display:flex;
          align-items:center;
          justify-content:center;

          cursor:pointer;

          background:
          rgba(255,255,255,0.08);

          transition:.3s;

          color:white;
        }

        .theme-btn:hover{
          transform:rotate(20deg);
        }

        /* AVATAR */

        .avatar{
          width:46px;
          height:46px;

          border-radius:50%;

          display:flex;
          align-items:center;
          justify-content:center;

          cursor:pointer;

          font-weight:700;

          color:white;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #2563eb,
            #9333ea
          );

          box-shadow:
          0 0 20px rgba(0,212,255,0.4);
        }

        /* DROPDOWN */

        .dropdown{
          position:absolute;

          top:70px;
          right:0;

          width:240px;

          padding:12px;

          border-radius:20px;

          background:
          rgba(10,10,20,0.92);

          backdrop-filter:blur(20px);

          border:
          1px solid rgba(255,255,255,0.08);

          animation:fade .25s ease;
        }

        .dropdown-item{
          display:flex;
          align-items:center;
          gap:12px;

          padding:14px;

          border-radius:14px;

          cursor:pointer;

          transition:.3s;

          color:white;
        }

        .dropdown-item:hover{
          background:
          rgba(255,255,255,0.08);
        }

        .dropdown-user{
          padding:14px;

          margin-bottom:8px;

          border-radius:14px;

          background:
          rgba(255,255,255,0.05);
        }

        .dropdown-user h4{
          margin-bottom:5px;
        }

        .role{
          color:#00d4ff;
          font-size:13px;
        }

        hr{
          border:none;

          height:1px;

          background:
          rgba(255,255,255,0.08);

          margin:10px 0;
        }

        /* MOBILE */

        .mobile-btn{
          display:none;

          font-size:22px;

          cursor:pointer;

          color:white;
        }

        @keyframes fade{

          from{
            opacity:0;
            transform:translateY(-10px);
          }

          to{
            opacity:1;
            transform:translateY(0);
          }

        }

        @media(max-width:900px){

          .mobile-btn{
            display:block;
          }

          .links{
            position:fixed;

            top:85px;

            right:${
              mobile ? "20px" : "-100%"
            };

            width:280px;

            flex-direction:column;
            align-items:flex-start;

            padding:20px;

            border-radius:24px;

            background:
            rgba(10,10,20,0.96);

            backdrop-filter:blur(18px);

            border:
            1px solid rgba(255,255,255,0.08);

            transition:.4s;
          }

          .nav-link,
          .btn{
            width:100%;
          }

        }

      `}</style>

      <div className="nav">

        {/* LOGO */}

        <div
          className="logo"
          onClick={() =>
            (window.location.href =
              "/")
          }
        >

          <FaGem className="logo-icon" />

          ShopX

        </div>

        {/* MOBILE */}

        <div
          className="mobile-btn"
          onClick={() =>
            setMobile(!mobile)
          }
        >

          {mobile
            ? <FaTimes />
            : <FaBars />}

        </div>

        {/* LINKS */}

        <div className="links">

          {/* HOME */}

          <a
            href="/"
            className="nav-link"
          >
            Home
          </a>

          {/* CUSTOMER ONLY */}

          {(!user ||
            user.role ===
              "customer") && (
            <>

              <a
                href="/category/clothing"
                className="nav-link"
              >
                Clothing
              </a>

              <a
                href="/category/electronics"
                className="nav-link"
              >
                Electronics
              </a>

              <a
                href="/category/shoes"
                className="nav-link"
              >
                Shoes
              </a>

              <a
                href="/category/watch"
                className="nav-link"
              >
                Watches
              </a>

              {/* CART */}

              <a
                href="/cart"
                className="nav-link cart"
              >

                <FaShoppingCart />

                Cart

                <span className="cart-count">
                  {count}
                </span>

              </a>

            </>
          )}

          {/* THEME */}

          <div
            className="theme-btn"
            onClick={toggleTheme}
          >

            {theme === "dark"
              ? <FaSun />
              : <FaMoon />}

          </div>

          {/* NOT LOGIN */}

          {!user && (

            <div
              ref={authRef}
              style={{
                position:"relative",
              }}
            >

              <div
                className="btn"
                onClick={() =>
                  setAuthOpen(
                    !authOpen
                  )
                }
              >

                <FaUser />

                Account

              </div>

              {authOpen && (

                <div className="dropdown">

                  <div
                    className="dropdown-item"
                    onClick={() =>
                      (window.location.href =
                        "/login")
                    }
                  >

                    <FaUser />

                    Customer Login

                  </div>

                  <div
                    className="dropdown-item"
                    onClick={() =>
                      (window.location.href =
                        "/seller-login")
                    }
                  >

                    <FaStore />

                    Seller Login

                  </div>

                  <div
                    className="dropdown-item"
                    onClick={() =>
                      (window.location.href =
                        "/admin-login")
                    }
                  >

                    <FaUserShield />

                    Admin Login

                  </div>

                  <hr />

                  <div
                    className="dropdown-item"
                    onClick={() =>
                      (window.location.href =
                        "/register")
                    }
                  >

                    <FaFire />

                    Register

                  </div>

                </div>

              )}

            </div>

          )}

          {/* LOGIN */}

          {user && (

            <div
              ref={menuRef}
              style={{
                position:"relative",
              }}
            >

              <div
                className="avatar"
                onClick={() =>
                  setOpen(!open)
                }
              >

                {avatarLetter}

              </div>

              {open && (

                <div className="dropdown">

                  <div className="dropdown-user">

                    <h4>
                      {user.name}
                    </h4>

                    <div className="role">
                      {user.role}
                    </div>

                  </div>

                  {/* CUSTOMER */}

                  {user.role ===
                    "customer" && (

                    <div
                      className="dropdown-item"
                      onClick={() =>
                        (window.location.href =
                          "/orders")
                      }
                    >

                      <FaBoxOpen />

                      My Orders

                    </div>

                  )}

                  {/* SELLER */}

                  {user.role ===
                    "seller" && (

                    <div
                      className="dropdown-item"
                      onClick={() =>
                        (window.location.href =
                          "/seller")
                      }
                    >

                      <FaStore />

                      Seller Dashboard

                    </div>

                  )}

                  {/* ADMIN */}

                  {user.role ===
                    "admin" && (

                    <div
                      className="dropdown-item"
                      onClick={() =>
                        (window.location.href =
                          "/admin")
                      }
                    >

                      <FaUserShield />

                      Admin Dashboard

                    </div>

                  )}

                  <hr />

                  <div
                    className="dropdown-item"
                    onClick={logout}
                  >

                    <FaSignOutAlt />

                    Logout

                  </div>

                </div>

              )}

            </div>

          )}

        </div>

      </div>
    </>
  );
}

export default Navbar;