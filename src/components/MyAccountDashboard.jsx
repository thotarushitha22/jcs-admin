import React, { useState, useEffect } from "react";

const css = `
.acc{--blue:#2874f0;--orange:#ff9f00;--green:#388e3c;--line:#e0e0e0;--muted:#757575;
  background:#f1f3f6;min-height:100vh;font-family:Inter,Roboto,"Segoe UI",Arial,sans-serif;color:#212121;font-size:14px}
.acc *{box-sizing:border-box}
.acc-top{background:#131921;border-bottom:3px solid var(--orange);color:#fff;padding:14px 24px;font-weight:600;font-size:16px}
.acc-wrap{max-width:1000px;margin:0 auto;padding:24px 16px}
.acc h1{font-size:22px;font-weight:600;margin:0 0 4px}
.acc-sub{color:var(--muted);margin:0 0 20px}
.acc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:16px}
.acc-tile{background:#fff;border:1px solid var(--line);border-radius:4px;padding:18px;display:flex;gap:14px;align-items:flex-start;
  text-align:left;width:100%;font:inherit;color:inherit}
button.acc-tile{cursor:pointer}
button.acc-tile:hover{box-shadow:0 2px 10px rgba(0,0,0,.12);border-color:#c8d7f5}
.acc-ic{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:20px;flex-shrink:0}
.acc-tile h3{margin:0 0 4px;font-size:15px;font-weight:600}
.acc-tile p{margin:0;color:var(--muted);line-height:1.4}
.acc-soon{display:inline-block;margin-top:8px;font-size:11px;font-weight:600;color:var(--muted);background:#f1f3f6;border-radius:10px;padding:2px 8px}
.acc-back{background:none;border:0;color:var(--blue);font:inherit;font-weight:600;cursor:pointer;padding:0;margin-bottom:16px}
.acc-order{background:#fff;border:1px solid var(--line);border-radius:4px;margin-bottom:12px}
.acc-oh{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 18px;background:#fafafa;border-bottom:1px solid var(--line);color:var(--muted);font-size:13px}
.acc-oh b{display:block;color:#212121;font-size:14px}
.acc-ob{padding:16px 18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.acc-pill{display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:600;background:#e8f0fe;color:#1a56c4}
.acc-pill.g{background:#e6f4ea;color:#1b5e20}.acc-pill.a{background:#fff4e0;color:#b26a00}.acc-pill.r{background:#fdecea;color:#a31515}
.acc code{background:#f1f3f6;padding:2px 6px;border-radius:3px}
.acc-empty{background:#fff;border:1px solid var(--line);border-radius:4px;padding:48px 20px;text-align:center;color:var(--muted)}
.acc-price{font-size:18px;font-weight:600}
`;

const TILES = [
  { key: "my-orders", title: "My Orders", text: "Your recent and past orders, all in one place", icon: "📦", bg: "#fff4e0" },
  { title: "Selling History", text: "Track your sell requests and their status", icon: "🏷️", bg: "#e6f4ea" },
  { title: "Order Reports", text: "Generate and export filtered order reports", icon: "📄", bg: "#e8f0fe" },
  { title: "Account Information", text: "Check your account information", icon: "🛡️", bg: "#fdecea" },
  { title: "KYC Documents", text: "View or update your verification documents", icon: "🪪", bg: "#f3e5f5" },
  { title: "My Address", text: "Manage your saved delivery locations", icon: "📍", bg: "#ffe4e6" },
];

const pill = (s) => {
  const st = String(s || "").toUpperCase();
  if (st === "DELIVERED" || st === "COMPLETED") return "g";
  if (st === "CANCELLED") return "r";
  if (st === "PENDING" || st === "PROCESSING" || st === "PAID") return "a";
  return "";
};

export default function MyAccountDashboard() {
  const [currentView, setCurrentView] = useState("dashboard");
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem("orders") || "[]"));
  }, []);

  return (
    <div className="acc">
      <style>{css}</style>
      <div className="acc-top">My Account</div>
      <div className="acc-wrap">
        {currentView === "my-orders" ? (
          <>
            <button className="acc-back" onClick={() => setCurrentView("dashboard")}>&larr; Back to My Account</button>
            <h1>My Orders</h1>
            <p className="acc-sub">Your recent and past orders, all in one place</p>

            {orders.length === 0 ? (
              <div className="acc-empty">You haven't placed any orders yet.</div>
            ) : orders.map((order) => {
              const id = order.order_id || order.id;
              const total = Number(order.total_amount || order.total || 0);
              return (
                <div key={id} className="acc-order">
                  <div className="acc-oh">
                    <div>Order #<b>{id}</b></div>
                    <div>Total<b>₹{total.toLocaleString("en-IN")}</b></div>
                  </div>
                  <div className="acc-ob">
                    <div>
                      <span className={`acc-pill ${pill(order.status)}`}>{order.status || "PENDING"}</span>
                      <div style={{ marginTop: 8, color: "#757575" }}>
                        Tracking number:{" "}
                        {order.tracking_number ? <code>{order.tracking_number}</code> : <span>Not assigned yet</span>}
                      </div>
                    </div>
                    <div className="acc-price">₹{total.toLocaleString("en-IN")}</div>
                  </div>
                </div>
              );
            })}
          </>
        ) : (
          <>
            <h1>Your Account</h1>
            <p className="acc-sub">Manage your orders, profile and delivery details</p>
            <div className="acc-grid">
              {TILES.map((t) => {
                const body = (
                  <>
                    <div className="acc-ic" style={{ background: t.bg }}>{t.icon}</div>
                    <div>
                      <h3>{t.title}</h3>
                      <p>{t.text}</p>
                      {!t.key && <span className="acc-soon">Coming soon</span>}
                    </div>
                  </>
                );
                return t.key ? (
                  <button key={t.title} className="acc-tile" onClick={() => setCurrentView(t.key)}>{body}</button>
                ) : (
                  <div key={t.title} className="acc-tile">{body}</div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}