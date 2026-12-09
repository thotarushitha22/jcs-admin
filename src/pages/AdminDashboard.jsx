import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const css = `
.ad{--blue:#2874f0;--orange:#ff9f00;--line:#e0e0e0;--muted:#757575;display:flex;min-height:100vh;background:#f1f3f6;color:#212121;
  font-family:Inter,Roboto,"Segoe UI",Arial,sans-serif;font-size:14px}
.ad *{box-sizing:border-box}
.ad-side{width:240px;background:#fff;border-right:1px solid var(--line);display:flex;flex-direction:column;flex-shrink:0}
.ad-brand{height:56px;background:#131921;border-bottom:3px solid var(--orange);color:#fff;display:flex;align-items:center;padding:0 16px;font-weight:600;font-size:15px}
.ad-nav{flex:1;padding:12px 0}
.ad-nav button{width:100%;text-align:left;padding:11px 16px;border:0;border-left:3px solid var(--blue);background:#e8f0fe;color:var(--blue);font:inherit;font-weight:600;cursor:pointer}
.ad-foot{padding:12px 16px;border-top:1px solid var(--line)}
.ad-main{flex:1;min-width:0;padding:24px}
.ad h1{font-size:22px;font-weight:600;margin:0 0 4px}.ad-sub{color:var(--muted);margin:0 0 20px}
.ad-card{background:#fff;border:1px solid var(--line);border-radius:4px;padding:20px;margin-bottom:16px}
.ad-card h3{margin:0 0 12px;font-size:16px;font-weight:600}
.ad-in{width:100%;max-width:380px;padding:10px 12px;border:1px solid var(--line);border-radius:4px;font-size:14px;margin-bottom:16px}
.ad-in:focus{border-color:var(--blue);outline:none;box-shadow:0 0 0 2px #e8f0fe}
.ad-tw{overflow-x:auto}
.ad-t{width:100%;border-collapse:collapse;text-align:left;min-width:520px}
.ad-t th{background:#fafafa;color:var(--muted);font-size:12.5px;font-weight:600;padding:12px 14px;border-bottom:1px solid var(--line)}
.ad-t td{padding:12px 14px;border-bottom:1px solid #f0f0f0}
.ad-t tbody tr{cursor:pointer}.ad-t tbody tr:hover{background:#fafcff}
.ad-sel{padding:7px 10px;border:1px solid var(--line);border-radius:4px;background:#fff;font-size:13px}
.ad-btn{border:1px solid var(--line);background:#fff;padding:8px 14px;border-radius:4px;font:inherit;font-weight:600;cursor:pointer}
.ad-btn:hover{background:#f5f5f5}
.ad-link{background:none;border:0;color:var(--blue);font:inherit;font-weight:600;cursor:pointer;padding:0;margin-bottom:16px}
.ad-pill{display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:600;background:#e8f0fe;color:#1a56c4}
.ad-pill.g{background:#e6f4ea;color:#1b5e20}.ad-pill.a{background:#fff4e0;color:#b26a00}.ad-pill.r{background:#fdecea;color:#a31515}
.ad-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:16px}
.ad-grid{display:grid;grid-template-columns:2fr 1fr;gap:16px}
.ad-row{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #f0f0f0}
.ad-sum{display:flex;justify-content:space-between;padding:4px 0;color:var(--muted)}
.ad-sum.t{margin-top:8px;padding-top:12px;border-top:1px solid var(--line);color:#212121;font-weight:600;font-size:16px}
.ad-lab{font-size:12px;font-weight:600;color:var(--muted);margin:12px 0 2px}
.ad-steps{display:flex;max-width:560px;margin:0 auto}
.ad-step{flex:1;display:flex;flex-direction:column;align-items:center;position:relative;text-align:center}
.ad-step::after{content:"";position:absolute;top:15px;left:50%;width:100%;height:3px;background:#e0e0e0}
.ad-step.line::after{background:#388e3c}.ad-step:last-child::after{display:none}
.ad-dot{width:32px;height:32px;border-radius:50%;background:#e0e0e0;color:#fff;display:grid;place-items:center;font-weight:700;z-index:1}
.ad-step.done .ad-dot{background:#388e3c}
.ad-step span{margin-top:8px;font-size:13px;font-weight:600;color:#9e9e9e}.ad-step.done span{color:#212121}
@media(max-width:768px){.ad{flex-direction:column}.ad-side{width:100%;flex-direction:row;align-items:center;border-right:0;border-bottom:1px solid var(--line)}
  .ad-brand{height:auto;padding:12px 16px;border-bottom:0}.ad-nav{padding:0}.ad-nav button{border-left:0;border-bottom:3px solid var(--blue)}.ad-foot{border-top:0;padding:8px}
  .ad-grid{grid-template-columns:1fr}.ad-main{padding:16px}}
`;

const pill = (s) => {
  const st = String(s || "").toUpperCase();
  if (st === "DELIVERED") return "g";
  if (st === "CANCELLED") return "r";
  if (st === "PENDING" || st === "PROCESSING") return "a";
  return "";
};

function Sidebar({ onOrders, navigate }) {
  return (
    <aside className="ad-side">
      <div className="ad-brand">Admin Panel</div>
      <nav className="ad-nav"><button type="button" onClick={onOrders}>Orders Management</button></nav>
      <div className="ad-foot"><button type="button" className="ad-btn" style={{ width: "100%" }} onClick={() => navigate("/")}>&larr; Back to Store</button></div>
    </aside>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (storedUser.email !== "thotarushitha22@gmail.com" && storedUser.role !== "admin") {
      navigate("/admin-login");
    }
  }, [navigate]);

  useEffect(() => { loadData(); }, [activeTab]);

  const loadData = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("https://jcs-server-1.onrender.com/api/orders/admin/all", {
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      const data = await response.json();

      if (Array.isArray(data)) {
        setOrders(data.map((o) => ({
          order_id: o.order_id || o.id,
          user_name: o.buyer_name || o.user_name || o.shippingName || "Customer",
          user_email: o.buyer_email || o.user_email || o.email || "",
          total_amount: o.totalPrice || o.totalAmount || o.total_amount || 0,
          itemsPrice: o.itemsPrice || o.subtotal || 0,
          taxPrice: o.taxPrice || o.gst || 0,
          status: o.status || "Pending",
          paymentMethod: o.paymentMethod || "Cash on Delivery",
          paymentStatus: o.paymentStatus || "PAID",
          shippingAddress: o.shippingAddress || o.address || "",
          shippingCity: o.shippingCity || o.city || "",
          shippingPincode: o.shippingPincode || o.pincode || "",
          items: o.items || o.orderItems || [],
        })));
      }
    } catch (err) {
      console.error("Error loading records from backend:", err);
    }
  };

  const handleOrderStatusChange = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`https://jcs-server-1.onrender.com/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: newStatus }),
        credentials: "include",
      });
      const result = await response.json();

      if (result.success) {
        setOrders(orders.map((order) => (String(order.order_id) === String(orderId) ? { ...order, status: newStatus } : order)));
        if (selectedOrder && String(selectedOrder.order_id) === String(orderId)) setSelectedOrder((prev) => ({ ...prev, status: newStatus }));
      } else {
        alert("Failed to update status: " + (result.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Error updating order status:", error);
      alert("Server error while updating order status.");
    }
  };

  const q = searchTerm.toLowerCase();
  const filteredOrders = orders.filter((o) => String(o.order_id).toLowerCase().includes(q) || (o.user_name || "").toLowerCase().includes(q));
  const inr = (n) => Number(n).toLocaleString("en-IN");

  /* ---------- ORDER DETAIL VIEW ---------- */
  if (selectedOrder) {
    const o = selectedOrder;
    const status = String(o.status || "Pending").toUpperCase();
    const isDelivered = status === "DELIVERED";
    const isShipped = status === "SHIPPING" || status === "SHIPPED" || isDelivered;
    const payStatus = String(o.paymentStatus || "PAID").toUpperCase();

    const rawTotal = Number(o.total_amount || 0);
    let subtotal = Number(o.itemsPrice || 0);
    let tax = Number(o.taxPrice || 0);
    if (!subtotal || !tax) { subtotal = Math.round(rawTotal / 1.18); tax = rawTotal - subtotal; }

    const itemsList = o.items.length > 0 ? o.items : [{ title: "Order Item", qty: 1, price: rawTotal }];
    const steps = [["Order placed", true], ["Shipped", isShipped], ["Delivered", isDelivered]];

    return (
      <div className="ad">
        <style>{css}</style>
        <Sidebar onOrders={() => setSelectedOrder(null)} navigate={navigate} />
        <main className="ad-main">
          <button className="ad-link" onClick={() => setSelectedOrder(null)}>&larr; Back to all orders</button>

          <div className="ad-head">
            <div>
              <h1>Order #{o.order_id}</h1>
              <div style={{ color: "#757575" }}>Customer: <b style={{ color: "#212121" }}>{o.user_name}</b> · {payStatus} via {o.paymentMethod}</div>
            </div>
            <span className={`ad-pill ${pill(status)}`}>{status}</span>
          </div>

          <div className="ad-card">
            <div className="ad-steps">
              {steps.map(([label, done], i) => (
                <div key={label} className={`ad-step${done ? " done" : ""}${done && steps[i + 1]?.[1] ? " line" : ""}`}>
                  <div className="ad-dot">{done ? "✓" : i + 1}</div><span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ad-grid">
            <div className="ad-card">
              <h3>Items & tax breakdown</h3>
              {itemsList.map((item, idx) => {
                const title = item.product?.title || item.title || item.name || "Order Item";
                const qty = item.qty ?? item.quantity ?? 1;
                const price = Number(item.price ?? item.product?.price ?? subtotal);
                return (
                  <div key={idx} className="ad-row">
                    <div><b>{title}</b><div style={{ fontSize: 12, color: "#757575" }}>Qty {qty} × ₹{inr(price)}</div></div>
                    <b>₹{inr(price * qty)}</b>
                  </div>
                );
              })}
              <div style={{ marginTop: 12 }}>
                <div className="ad-sum"><span>Subtotal</span><span>₹{inr(subtotal)}</span></div>
                <div className="ad-sum"><span>GST (18%)</span><span>₹{inr(tax)}</span></div>
                <div className="ad-sum t"><span>Total amount</span><span style={{ color: "#2874f0" }}>₹{inr(rawTotal)}</span></div>
              </div>
            </div>

            <div className="ad-card">
              <h3>Customer & shipping</h3>
              <b>{o.user_name}</b>
              {o.user_email && <div style={{ color: "#757575" }}>{o.user_email}</div>}
              <div className="ad-lab">Shipping address</div>
              <div>{o.shippingAddress || "N/A"}</div>
              <div style={{ color: "#757575" }}>{o.shippingCity} {o.shippingPincode}</div>
              <div className="ad-lab">Update status</div>
              <select className="ad-sel" value={o.status} onChange={(e) => handleOrderStatusChange(o.order_id, e.target.value)}>
                {["Pending", "Processing", "Shipping", "Delivered", "Cancelled"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </main>
      </div>
    );
  }

  /* ---------- ORDERS LIST ---------- */
  return (
    <div className="ad">
      <style>{css}</style>
      <Sidebar onOrders={() => setActiveTab("orders")} navigate={navigate} />
      <main className="ad-main">
        <h1>Admin Dashboard</h1>
        <p className="ad-sub">Manage and update customer orders</p>

        <div className="ad-card">
          <h3>Orders ({filteredOrders.length})</h3>
          <input className="ad-in" type="text" placeholder="Search by order ID or customer name" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          <div className="ad-tw">
            <table className="ad-t">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr><td colSpan="4" style={{ textAlign: "center", color: "#757575", padding: 32 }}>No orders found.</td></tr>
                ) : filteredOrders.map((o) => (
                  <tr key={o.order_id} onClick={() => setSelectedOrder(o)}>
                    <td style={{ color: "#2874f0", fontWeight: 600 }}>#{o.order_id}</td>
                    <td>{o.user_name}</td>
                    <td>₹{inr(o.total_amount)}</td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <select className="ad-sel" value={o.status} onChange={(e) => handleOrderStatusChange(o.order_id, e.target.value)}>
                        {["Pending", "Processing", "Shipping", "Delivered", "Cancelled"].map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}