// src/pages/Admin.jsx

import React, {
  useEffect,
  useState,
} from "react";

import API from "../api/api";

import {
  FaUsers,
  FaBoxOpen,
  FaTrash,
  FaSignOutAlt,
  FaChartBar,
  FaMoneyBillWave,
  FaShoppingCart,
  FaStore,
  FaFire,
  FaRupeeSign,
} from "react-icons/fa";

function Admin() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  if (
    !user ||
    user.role !== "admin"
  ) {

    window.location.href =
      "/admin-login";

    return null;

  }

  const [tab, setTab] =
    useState("dashboard");

  const [sellers, setSellers] =
    useState([]);

  const [products, setProducts] =
    useState([]);

  const [orders, setOrders] =
    useState([]);

  // FETCH SELLERS

  const fetchSellers = async () => {

    try {

      const res = await API.get(
        "/admin/sellers"
      );

      setSellers(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  // FETCH PRODUCTS

  const fetchProducts =
    async () => {

      try {

        const res = await API.get(
          "/admin/products"
        );

        setProducts(res.data);

      } catch (err) {

        console.log(err);

      }

    };

  // FETCH ORDERS

  const fetchOrders = async () => {

    try {

      const res = await API.get(
        "/orders"
      );

      setOrders(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    fetchSellers();
    fetchProducts();
    fetchOrders();

  }, []);

  // DELETE PRODUCT

  const deleteProduct =
    async (id) => {

      try {

        const confirmDelete =
          window.confirm(
            "Delete Product?"
          );

        if (!confirmDelete)
          return;

        await API.delete(
          `/products/${id}`
        );

        alert(
          "Product Deleted"
        );

        fetchProducts();

      } catch (err) {

        console.log(err);

      }

    };

  // LOGOUT

  const logout = () => {

    localStorage.clear();

    window.location.href = "/";

  };

  // ANALYTICS

  const totalRevenue =
    orders.reduce(
      (a, b) => a + b.total,
      0
    );

  const totalProducts =
    products.length;

  const totalOrders =
    orders.length;

  const totalSellers =
    sellers.length;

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

        .admin{
          display:flex;
          min-height:100vh;

          color:white;

          background:
            radial-gradient(circle at top left, rgba(0,212,255,0.18), transparent 30%),
            radial-gradient(circle at top right, rgba(255,0,150,0.15), transparent 30%),
            linear-gradient(135deg,#070b14,#111827,#0f172a);
        }

        /* SIDEBAR */

        .sidebar{
          width:270px;

          padding:25px;

          background:
          rgba(255,255,255,0.05);

          border-right:
          1px solid rgba(255,255,255,0.08);

          backdrop-filter:blur(18px);
        }

        .logo{
          font-size:34px;
          font-weight:700;

          margin-bottom:40px;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #ff00aa
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        .menu{
          display:flex;
          align-items:center;
          gap:12px;

          padding:15px 18px;

          margin-bottom:14px;

          border-radius:16px;

          cursor:pointer;

          transition:.3s;
        }

        .menu:hover{
          background:
          rgba(255,255,255,0.08);
        }

        .active{
          background:linear-gradient(
            45deg,
            #00d4ff,
            #7c3aed
          );
        }

        /* CONTENT */

        .content{
          flex:1;

          padding:30px;
        }

        /* HERO */

        .hero{
          padding:35px;

          border-radius:30px;

          margin-bottom:30px;

          background:linear-gradient(
            135deg,
            rgba(0,212,255,0.18),
            rgba(124,58,237,0.22)
          );

          border:
          1px solid rgba(255,255,255,0.08);
        }

        .hero h1{
          font-size:54px;
          margin-bottom:15px;
        }

        .hero p{
          color:#dbeafe;
          line-height:1.8;
        }

        .hero-badge{
          display:inline-flex;
          align-items:center;
          gap:8px;

          margin-top:20px;

          padding:10px 18px;

          border-radius:30px;

          background:
          rgba(255,255,255,0.12);
        }

        /* STATS */

        .stats{
          display:grid;

          grid-template-columns:
          repeat(auto-fit,minmax(220px,1fr));

          gap:22px;

          margin-bottom:35px;
        }

        .stat-card{
          padding:25px;

          border-radius:24px;

          background:
          rgba(255,255,255,0.05);

          border:
          1px solid rgba(255,255,255,0.08);

          transition:.4s;
        }

        .stat-card:hover{
          transform:translateY(-8px);
        }

        .stat-top{
          display:flex;
          justify-content:space-between;

          margin-bottom:15px;
        }

        .stat-icon{
          font-size:28px;
          color:#38bdf8;
        }

        .stat-card h2{
          font-size:34px;
        }

        .stat-card p{
          color:#cbd5e1;
        }

        /* GLASS */

        .glass{
          background:
          rgba(255,255,255,0.05);

          border-radius:28px;

          padding:30px;

          border:
          1px solid rgba(255,255,255,0.08);

          margin-bottom:30px;

          backdrop-filter:blur(18px);
        }

        .glass h2{
          margin-bottom:25px;
        }

        /* PRODUCTS */

        .grid{
          display:grid;

          grid-template-columns:
          repeat(auto-fit,minmax(300px,1fr));

          gap:24px;
        }

        .card{
          overflow:hidden;

          border-radius:26px;

          background:
          rgba(255,255,255,0.05);

          border:
          1px solid rgba(255,255,255,0.08);

          transition:.4s;
        }

        .card:hover{
          transform:translateY(-10px);
        }

        .card img{
          width:100%;
          height:260px;
          object-fit:cover;
        }

        .card-content{
          padding:22px;
        }

        .tag{
          display:inline-flex;
          align-items:center;
          gap:6px;

          padding:6px 12px;

          border-radius:20px;

          margin-bottom:12px;

          font-size:12px;

          background:
          rgba(0,212,255,0.12);

          color:#67e8f9;
        }

        .price{
          font-size:30px;
          font-weight:700;

          margin:12px 0;
        }

        .category{
          display:inline-block;

          margin-top:10px;

          padding:6px 12px;

          border-radius:20px;

          font-size:12px;

          background:
          rgba(255,255,255,0.08);
        }

        .delete-btn{
          margin-top:20px;

          width:100%;

          padding:14px;

          border:none;

          border-radius:14px;

          cursor:pointer;

          color:white;

          font-weight:600;

          background:linear-gradient(
            45deg,
            #ff4d4f,
            #dc2626
          );
        }

        /* TABLE */

        table{
          width:100%;
          border-collapse:collapse;
        }

        th,
        td{
          padding:16px;
          text-align:left;
        }

        th{
          color:#38bdf8;
        }

        tr{
          border-bottom:
          1px solid rgba(255,255,255,0.08);
        }

        @media(max-width:900px){

          .admin{
            flex-direction:column;
          }

          .sidebar{
            width:100%;
          }

          .hero h1{
            font-size:40px;
          }

        }

      `}</style>

      <div className="admin">

        {/* SIDEBAR */}

        <div className="sidebar">

          <div className="logo">
            ADMIN PRO
          </div>

          <div
            className={`menu ${
              tab === "dashboard"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setTab("dashboard")
            }
          >

            <FaChartBar />

            Dashboard

          </div>

          <div
            className={`menu ${
              tab === "products"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setTab("products")
            }
          >

            <FaBoxOpen />

            Products

          </div>

          <div
            className={`menu ${
              tab === "orders"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setTab("orders")
            }
          >

            <FaShoppingCart />

            Orders

          </div>

          <div
            className={`menu ${
              tab === "sellers"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setTab("sellers")
            }
          >

            <FaStore />

            Sellers

          </div>

          <div
            className="menu"
            onClick={logout}
          >

            <FaSignOutAlt />

            Logout

          </div>

        </div>

        {/* CONTENT */}

        <div className="content">

          {/* HERO */}

          <div className="hero">

            <h1>
              Marketplace Control 🚀
            </h1>

            <p>
              Manage products,
              sellers and orders
              from one premium
              admin dashboard.
            </p>

            <div className="hero-badge">

              <FaFire />

              Marketplace Analytics

            </div>

          </div>

          {/* STATS */}

          <div className="stats">

            <div className="stat-card">

              <div className="stat-top">

                <FaStore className="stat-icon" />

              </div>

              <h2>
                {totalSellers}
              </h2>

              <p>
                Total Sellers
              </p>

            </div>

            <div className="stat-card">

              <div className="stat-top">

                <FaBoxOpen className="stat-icon" />

              </div>

              <h2>
                {totalProducts}
              </h2>

              <p>
                Total Products
              </p>

            </div>

            <div className="stat-card">

              <div className="stat-top">

                <FaShoppingCart className="stat-icon" />

              </div>

              <h2>
                {totalOrders}
              </h2>

              <p>
                Orders
              </p>

            </div>

            <div className="stat-card">

              <div className="stat-top">

                <FaMoneyBillWave className="stat-icon" />

              </div>

              <h2>
                ₹{totalRevenue}
              </h2>

              <p>
                Revenue
              </p>

            </div>

          </div>

          {/* PRODUCTS */}

          {tab === "products" && (

            <div className="glass">

              <h2>
                All Products
              </h2>

              <div className="grid">

                {products.map((p) => (

                  <div
                    className="card"
                    key={p._id}
                  >

                    <img
                      src={`http://localhost:5000${p.image}`}
                      alt={p.name}
                    />

                    <div className="card-content">

                      <div className="tag">

                        <FaFire />

                        Marketplace Product

                      </div>

                      <h2>
                        {p.name}
                      </h2>

                      <div className="price">

                        <FaRupeeSign />

                        {p.price}

                      </div>

                      <p>
                        {p.description}
                      </p>

                      <div className="category">

                        {p.category}

                      </div>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteProduct(
                            p._id
                          )
                        }
                      >

                        <FaTrash />

                        {" "}
                        Delete Product

                      </button>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          )}

          {/* ORDERS */}

          {tab === "orders" && (

            <div className="glass">

              <h2>
                Orders
              </h2>

              <table>

                <thead>

                  <tr>

                    <th>
                      Customer
                    </th>

                    <th>
                      Total
                    </th>

                    <th>
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {orders.map((o) => (

                    <tr key={o._id}>

                      <td>
                        {o.user?.name}
                      </td>

                      <td>
                        ₹{o.total}
                      </td>

                      <td>
                        {o.status}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

          {/* SELLERS */}

          {tab === "sellers" && (

            <div className="glass">

              <h2>
                Sellers
              </h2>

              <table>

                <thead>

                  <tr>

                    <th>
                      Name
                    </th>

                    <th>
                      Email
                    </th>

                    <th>
                      Role
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {sellers.map((s) => (

                    <tr key={s._id}>

                      <td>
                        {s.name}
                      </td>

                      <td>
                        {s.email}
                      </td>

                      <td>
                        {s.role}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>
    </>
  );
}

export default Admin;