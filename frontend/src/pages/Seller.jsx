import React, {
  useEffect,
  useState,
} from "react";

import API from "../api/api";

import {
  FaPlus,
  FaTrash,
  FaBoxOpen,
  FaRupeeSign,
  FaTag,
  FaStore,
  FaChartLine,
  FaShoppingBag,
  FaFire,
} from "react-icons/fa";

function Seller() {

  const seller = JSON.parse(
    localStorage.getItem("user")
  );

  if (
    !seller ||
    seller.role !== "seller"
  ) {

    window.location.href =
      "/seller-login";

    return null;

  }

  // STATES

  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] =
    useState({

      name:"",
      price:"",
      description:"",
      category:"clothing",
      image:null,

    });

  // FETCH PRODUCTS

  const fetchProducts = async () => {

    try {

      const res = await API.get(
        `/products/seller/${seller._id}`
      );

      setProducts(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    fetchProducts();

  }, []);

  // HANDLE INPUTS

  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target;

    setForm({

      ...form,

      [name]:value,

    });

  };

  // HANDLE IMAGE

  const handleImage = (e) => {

    setForm({

      ...form,

      image:e.target.files[0],

    });

  };

  // ADD PRODUCT

  const addProduct = async (
    e
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      const data =
        new FormData();

      data.append(
        "name",
        form.name
      );

      data.append(
        "price",
        form.price
      );

      data.append(
        "description",
        form.description
      );

      data.append(
        "category",
        form.category
      );

      data.append(
        "image",
        form.image
      );

      data.append(
        "seller",
        seller._id
      );

      // AUTO APPEAR PRODUCT

      await API.post(
        "/products",
        data
      );

      alert(
        "Product Added 🚀"
      );

      setForm({

        name:"",
        price:"",
        description:"",
        category:"clothing",
        image:null,

      });

      fetchProducts();

    } catch (err) {

      console.log(err);

      alert(
        "Upload Failed"
      );

    } finally {

      setLoading(false);

    }

  };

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
          "Deleted Successfully"
        );

        fetchProducts();

      } catch (err) {

        console.log(err);

      }

    };

  // TOTAL INVENTORY

  const totalValue =
    products.reduce(
      (a, b) =>
        a + Number(b.price),
      0
    );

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

        .seller{
          min-height:100vh;
          padding:30px;

          color:white;

          background:
            radial-gradient(circle at top left, rgba(0,212,255,0.18), transparent 30%),
            radial-gradient(circle at top right, rgba(255,0,150,0.15), transparent 30%),
            linear-gradient(135deg,#070b14,#111827,#0f172a);
        }

        /* TOPBAR */

        .topbar{
          display:flex;
          justify-content:space-between;
          align-items:center;

          padding:20px 25px;

          border-radius:24px;

          margin-bottom:30px;

          background:
          rgba(255,255,255,0.05);

          border:
          1px solid rgba(255,255,255,0.08);

          backdrop-filter:blur(18px);
        }

        .logo{
          font-size:34px;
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
          padding:40px;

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
          max-width:700px;
        }

        .badge{
          display:inline-flex;
          align-items:center;
          gap:8px;

          margin-top:20px;

          padding:10px 18px;

          border-radius:30px;

          background:
          rgba(255,255,255,0.12);
        }

        /* AI BANNER */

        .ai-banner{
          display:grid;

          grid-template-columns:
          1.2fr 1fr;

          gap:30px;

          align-items:center;

          padding:35px;

          margin-bottom:35px;

          border-radius:30px;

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

        .ai-box span{
          color:#cbd5e1;
          font-size:14px;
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

          margin-bottom:35px;

          backdrop-filter:blur(18px);
        }

        .glass h2{
          margin-bottom:25px;
        }

        /* FORM */

        .form-grid{
          display:grid;

          grid-template-columns:
          repeat(auto-fit,minmax(260px,1fr));

          gap:20px;
        }

        .input-box{
          display:flex;
          flex-direction:column;
        }

        .input-box label{
          margin-bottom:10px;
          color:#cbd5e1;
        }

        .input-box input,
        .input-box textarea,
        .input-box select{
          padding:15px;

          border:none;

          border-radius:14px;

          outline:none;

          color:white;

          background:
          rgba(255,255,255,0.08);
        }

        textarea{
          min-height:120px;
          resize:none;
        }

        .submit-btn{
          margin-top:25px;

          padding:16px 24px;

          border:none;

          border-radius:16px;

          cursor:pointer;

          color:white;

          font-size:16px;
          font-weight:600;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #2563eb,
            #9333ea
          );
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

        .empty{
          text-align:center;
          padding:80px 20px;
        }

        .empty h2{
          font-size:42px;
          margin-bottom:10px;
        }

        .empty p{
          color:#cbd5e1;
        }

        @media(max-width:900px){

          .topbar{
            flex-direction:column;
            gap:15px;
          }

          .hero h1,
          .ai-left h1{
            font-size:40px;
          }

          .ai-banner{
            grid-template-columns:1fr;
          }

        }

      `}</style>

      <div className="seller">

        {/* TOPBAR */}

        <div className="topbar">

          <div className="logo">
            Seller PRO
          </div>

          <div>
            Welcome,
            {" "}
            {seller.name}
          </div>

        </div>

        {/* HERO */}

        <div className="hero">

          <h1>
            Sell Like A Pro 🚀
          </h1>

          <p>
            Upload products instantly
            and manage your luxury
            marketplace inventory.
          </p>

          <div className="badge">

            <FaFire />

            Premium Seller Dashboard

          </div>

        </div>

        {/* AI BANNER */}

        <div className="ai-banner">

          <div className="ai-left">

            <div className="ai-badge">
              🤖 AI POWERED
            </div>

            <h1>
              Smart AI Seller Assistant
            </h1>

            <p>
              AI analyzes your products,
              predicts trends, boosts sales
              and helps you grow faster.
            </p>

            <div className="ai-stats">

              <div className="ai-box">

                <h2>+245%</h2>

                <span>
                  Sales Growth
                </span>

              </div>

              <div className="ai-box">

                <h2>98%</h2>

                <span>
                  AI Accuracy
                </span>

              </div>

              <div className="ai-box">

                <h2>24/7</h2>

                <span>
                  Market Insights
                </span>

              </div>

            </div>

          </div>

          <div className="ai-right">

            <img
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop"
              alt="ai"
            />

          </div>

        </div>

        {/* STATS */}

        <div className="stats">

          <div className="stat-card">

            <div className="stat-top">

              <FaShoppingBag className="stat-icon" />

            </div>

            <h2>
              {products.length}
            </h2>

            <p>
              Total Products
            </p>

          </div>

          <div className="stat-card">

            <div className="stat-top">

              <FaChartLine className="stat-icon" />

            </div>

            <h2>
              ₹{totalValue}
            </h2>

            <p>
              Inventory Value
            </p>

          </div>

          <div className="stat-card">

            <div className="stat-top">

              <FaStore className="stat-icon" />

            </div>

            <h2>
              Active
            </h2>

            <p>
              Store Status
            </p>

          </div>

        </div>

        {/* ADD PRODUCT */}

        <div className="glass">

          <h2>
            <FaPlus />
            {" "}Add Product
          </h2>

          <form
            onSubmit={addProduct}
          >

            <div className="form-grid">

              <div className="input-box">

                <label>
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="input-box">

                <label>
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="input-box">

                <label>
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >

                  <option value="clothing">
                    Clothing
                  </option>

                  <option value="electronics">
                    Electronics
                  </option>

                  <option value="shoes">
                    Shoes
                  </option>

                  <option value="watch">
                    Luxury Watches
                  </option>

                </select>

              </div>

              <div className="input-box">

                <label>
                  Product Image
                </label>

                <input
                  type="file"
                  onChange={handleImage}
                  required
                />

              </div>

            </div>

            <div
              className="input-box"
              style={{
                marginTop:"20px",
              }}
            >

              <label>
                Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
              ></textarea>

            </div>

            <button
              className="submit-btn"
              disabled={loading}
            >

              <FaPlus />

              {" "}

              {loading
                ? "Uploading..."
                : "Add Product"}

            </button>

          </form>

        </div>

        {/* PRODUCTS */}

        <div className="glass">

          <h2>
            <FaBoxOpen />
            {" "}My Products
          </h2>

          {products.length ===
          0 ? (

            <div className="empty">

              <h2>
                No Products Yet
              </h2>

              <p>
                Start uploading
                products.
              </p>

            </div>

          ) : (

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

                      Trending Product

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

                      <FaTag />

                      {" "}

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

                      {" "}Delete Product

                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>
    </>
  );
}

export default Seller;