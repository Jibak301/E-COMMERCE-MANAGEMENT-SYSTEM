import React, {
  useEffect,
  useState,
} from "react";

import API from "../api/api";

import {
  FaBoxOpen,
  FaMapMarkerAlt,
  FaTruck,
  FaTimes,
  FaCheckCircle,
  FaClock,
  FaBox,
  FaShippingFast,
  FaMoneyBillWave,
  FaStar,
  FaBolt,
} from "react-icons/fa";

function Orders() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [orders, setOrders] =
    useState([]);

  // FETCH ORDERS

  const fetchOrders = () => {

    if (user) {

      API.get(
        `/orders/user/${user._id}`
      )
        .then((res) =>
          setOrders(res.data)
        )
        .catch(console.log);

    }

  };

  useEffect(() => {

    fetchOrders();

  }, []);

  // CANCEL ORDER

  const cancelOrder = async (
    id
  ) => {

    try {

      const confirmCancel =
        window.confirm(
          "Are you sure to cancel this order?"
        );

      if (!confirmCancel)
        return;

      await API.put(
        `/orders/${id}/cancel`
      );

      alert(
        "Order Cancelled ❌"
      );

      fetchOrders();

    } catch (err) {

      console.log(err);

      alert("Cancel failed");

    }

  };

  // STEP

  const getStep = (
    status
  ) => {

    switch (status) {

      case "Placed":
        return 1;

      case "Shipped":
        return 2;

      case "Out For Delivery":
        return 3;

      case "Delivered":
        return 4;

      default:
        return 1;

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
          padding:30px;

          color:white;

          background:
            radial-gradient(circle at top left, rgba(0,212,255,0.18), transparent 30%),
            radial-gradient(circle at top right, rgba(255,0,150,0.15), transparent 30%),
            linear-gradient(135deg,#070b14,#111827,#0f172a);
        }

        .title{
          display:flex;
          align-items:center;
          gap:14px;

          font-size:52px;

          margin-bottom:35px;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #ff00aa
          );

          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
        }

        /* CARD */

        .glass{
          background:
          rgba(255,255,255,0.05);

          backdrop-filter:blur(18px);

          border-radius:28px;

          padding:30px;

          margin-bottom:35px;

          border:
          1px solid rgba(255,255,255,0.08);

          animation:fadeUp .5s ease;
        }

        .top{
          display:flex;
          justify-content:space-between;
          align-items:center;

          flex-wrap:wrap;

          gap:20px;

          margin-bottom:25px;
        }

        .order-id{
          font-size:24px;
          font-weight:700;
        }

        .status{
          padding:12px 20px;

          border-radius:30px;

          font-size:14px;

          display:flex;
          align-items:center;
          gap:8px;

          font-weight:600;
        }

        .Placed{
          background:linear-gradient(
            45deg,
            #f59e0b,
            #f97316
          );
        }

        .Shipped{
          background:linear-gradient(
            45deg,
            #00d4ff,
            #2563eb
          );
        }

        .Delivered{
          background:linear-gradient(
            45deg,
            #22c55e,
            #16a34a
          );
        }

        .Cancelled{
          background:linear-gradient(
            45deg,
            #ff4d4f,
            #dc2626
          );
        }

        /* TIMELINE */

        .timeline{
          display:flex;
          justify-content:space-between;
          align-items:center;

          position:relative;

          margin:40px 0;
        }

        .line{
          position:absolute;

          top:25px;
          left:0;

          width:100%;
          height:5px;

          background:
          rgba(255,255,255,0.1);

          z-index:1;
        }

        .progress{
          position:absolute;

          top:25px;
          left:0;

          height:5px;

          background:linear-gradient(
            45deg,
            #00d4ff,
            #7c3aed
          );

          z-index:2;
        }

        .step{
          position:relative;

          z-index:3;

          display:flex;
          flex-direction:column;
          align-items:center;

          width:25%;
        }

        .circle{
          width:60px;
          height:60px;

          border-radius:50%;

          display:flex;
          justify-content:center;
          align-items:center;

          margin-bottom:12px;

          font-size:22px;

          background:
          rgba(255,255,255,0.08);

          border:
          2px solid rgba(255,255,255,0.08);
        }

        .active .circle{
          background:linear-gradient(
            45deg,
            #00d4ff,
            #7c3aed
          );

          border:none;
        }

        .step p{
          text-align:center;
          color:#d1d5db;
          font-size:14px;
        }

        /* ITEMS */

        .items{
          display:grid;

          grid-template-columns:
          repeat(auto-fit,minmax(280px,1fr));

          gap:20px;

          margin-top:25px;
        }

        .item{
          background:
          rgba(255,255,255,0.05);

          border-radius:22px;

          overflow:hidden;

          border:
          1px solid rgba(255,255,255,0.08);

          transition:.4s;
        }

        .item:hover{
          transform:translateY(-8px);
        }

        .item img{
          width:100%;
          height:220px;
          object-fit:cover;
        }

        .item-content{
          padding:20px;
        }

        .badge{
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
          font-size:28px;
          font-weight:700;

          margin:12px 0;
        }

        .row{
          display:flex;
          justify-content:space-between;

          margin-top:10px;

          color:#d1d5db;
        }

        .address{
          margin-top:20px;

          display:flex;
          align-items:center;
          gap:10px;

          color:#cbd5e1;
        }

        .cancelBtn{
          margin-top:20px;

          padding:12px 18px;

          border:none;

          border-radius:14px;

          background:linear-gradient(
            45deg,
            #ff4d4f,
            #dc2626
          );

          color:white;

          cursor:pointer;

          display:flex;
          align-items:center;
          gap:8px;

          font-weight:600;
        }

        .cancelBtn:hover{
          opacity:.85;
        }

        .empty{
          text-align:center;
          padding:120px 20px;
        }

        .empty h2{
          font-size:48px;
          margin-bottom:10px;
        }

        .empty p{
          color:#cbd5e1;
        }

        @keyframes fadeUp{

          from{
            opacity:0;
            transform:translateY(20px);
          }

          to{
            opacity:1;
            transform:translateY(0);
          }

        }

        @media(max-width:900px){

          .timeline{
            flex-direction:column;
            gap:30px;
          }

          .line,
          .progress{
            display:none;
          }

          .step{
            width:100%;
          }

          .title{
            font-size:38px;
          }

        }

      `}</style>

      <div className="page">

        <h1 className="title">
          <FaBoxOpen />
          My Orders
        </h1>

        {orders.length === 0 ? (

          <div className="empty">

            <h2>
              No Orders Yet
            </h2>

            <p>
              Your orders will appear
              here after checkout.
            </p>

          </div>

        ) : (

          orders.map((o) => {

            const step =
              getStep(o.status);

            return (

              <div
                className="glass"
                key={o._id}
              >

                {/* TOP */}

                <div className="top">

                  <div>

                    <div className="order-id">
                      Order #
                      {o._id.slice(-6)}
                    </div>

                    <p>
                      Total:
                      {" "}
                      ₹{o.total}
                    </p>

                  </div>

                  <span
                    className={`status ${o.status}`}
                  >

                    <FaTruck />

                    {o.status}

                  </span>

                </div>

                {/* TRACKING */}

                {o.status !==
                  "Cancelled" && (

                  <div className="timeline">

                    <div className="line"></div>

                    <div
                      className="progress"
                      style={{
                        width:
                          step === 1
                            ? "10%"
                            : step === 2
                            ? "40%"
                            : step === 3
                            ? "70%"
                            : "100%",
                      }}
                    ></div>

                    {/* STEP 1 */}

                    <div
                      className={`step ${
                        step >= 1
                          ? "active"
                          : ""
                      }`}
                    >

                      <div className="circle">
                        <FaClock />
                      </div>

                      <p>
                        Order
                        <br />
                        Placed
                      </p>

                    </div>

                    {/* STEP 2 */}

                    <div
                      className={`step ${
                        step >= 2
                          ? "active"
                          : ""
                      }`}
                    >

                      <div className="circle">
                        <FaBox />
                      </div>

                      <p>
                        Packed
                        <br />
                        Processing
                      </p>

                    </div>

                    {/* STEP 3 */}

                    <div
                      className={`step ${
                        step >= 3
                          ? "active"
                          : ""
                      }`}
                    >

                      <div className="circle">
                        <FaShippingFast />
                      </div>

                      <p>
                        Out For
                        <br />
                        Delivery
                      </p>

                    </div>

                    {/* STEP 4 */}

                    <div
                      className={`step ${
                        step >= 4
                          ? "active"
                          : ""
                      }`}
                    >

                      <div className="circle">
                        <FaCheckCircle />
                      </div>

                      <p>
                        Package
                        <br />
                        Delivered
                      </p>

                    </div>

                  </div>

                )}

                {/* ITEMS */}

                <div className="items">

                  {o.items.map(
                    (i, idx) => (

                      <div
                        className="item"
                        key={idx}
                      >

                        <img
                          src={`http://localhost:5000${i.product?.image}`}
                          alt={i.name}
                        />

                        <div className="item-content">

                          <div className="badge">

                            <FaBolt />

                            Trending Product

                          </div>

                          <h3>
                            {i.name}
                          </h3>

                          <div className="price">
                            ₹
                            {i.price}
                          </div>

                          <div className="row">

                            <span>
                              Qty:
                              {" "}
                              {i.quantity}
                            </span>

                            <span>
                              <FaStar />
                              {" "}4.9
                            </span>

                          </div>

                        </div>

                      </div>

                    )
                  )}

                </div>

                {/* ADDRESS */}

                <div className="address">

                  <FaMapMarkerAlt />

                  {o.address?.addressLine},
                  {" "}
                  {o.address?.city}
                  {" "}
                  (
                  {o.address?.pincode}
                  )

                </div>

                {/* TOTAL */}

                <div
                  style={{
                    marginTop:"20px",
                    fontSize:"26px",
                    fontWeight:"700",
                  }}
                >

                  <FaMoneyBillWave />
                  {" "}Total:
                  {" "}
                  ₹{o.total}

                </div>

                {/* CANCEL */}

                {o.status !==
                  "Delivered" &&
                  o.status !==
                    "Cancelled" && (

                  <button
                    className="cancelBtn"
                    onClick={() =>
                      cancelOrder(
                        o._id
                      )
                    }
                  >

                    <FaTimes />

                    Cancel Order

                  </button>

                )}

              </div>

            );

          })

        )}

      </div>
    </>
  );
}

export default Orders;