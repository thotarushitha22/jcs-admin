import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  ShoppingBag, Package, Warehouse, Truck, Users, Store,
  IndianRupee, MapPin, CheckCircle, Menu, X, Search, Plus, Printer, ArrowLeft, LogOut,
} from "lucide-react";

/* =========================================================
   DESIGN SYSTEM  (Amazon navy header + Flipkart blue actions)
========================================================= */
const styles = `
:root{
  --navy:#131921; --navy-2:#232f3e; --blue:#2874f0; --blue-d:#1a5fd0; --blue-l:#e8f0fe;
  --orange:#ff9f00; --orange-d:#e68a00; --green:#388e3c; --green-l:#e6f4ea;
  --red:#d32f2f; --red-l:#fdecea; --amber-l:#fff4e0; --amber:#b26a00;
  --bg:#f1f3f6; --card:#fff; --line:#e0e0e0; --text:#212121; --muted:#757575; --r:4px;
}
.adm *{box-sizing:border-box}
.adm{display:flex;height:100vh;background:var(--bg);color:var(--text);overflow:hidden;
  font-family:Inter,Roboto,"Segoe UI",Arial,sans-serif;font-size:14px}
.adm button{font-family:inherit}
.adm :focus-visible{outline:2px solid var(--blue);outline-offset:2px}

/* sidebar */
.a-side{width:248px;background:var(--card);border-right:1px solid var(--line);display:flex;flex-direction:column;flex-shrink:0;z-index:1000;transition:margin-left .25s ease}
.a-side.closed{margin-left:-249px}
.a-x{margin-left:auto;background:none;border:0;color:#b8c2cc;cursor:pointer;display:flex;padding:4px;border-radius:4px}
.a-x:hover{color:#fff;background:var(--navy-2)}
.a-brand{height:56px;background:var(--navy);display:flex;align-items:center;gap:10px;padding:0 16px;color:#fff;flex-shrink:0;border-bottom:3px solid var(--orange)}
.a-logo{width:30px;height:30px;border-radius:4px;background:var(--orange);color:var(--navy);display:grid;place-items:center;font-weight:800;font-size:13px}
.a-brand b{font-size:15px;line-height:1.1}.a-brand small{display:block;font-size:11px;color:#b8c2cc;font-weight:400}
.a-navwrap{flex:1;overflow-y:auto;padding:12px 0}
.a-group{padding:10px 16px 6px;font-size:12px;color:var(--muted);font-weight:600}
.a-nav{width:100%;display:flex;align-items:center;gap:12px;padding:11px 16px;border:0;border-left:3px solid transparent;background:none;
  color:#424242;font-size:14px;cursor:pointer;text-align:left}
.a-nav:hover{background:#f5f7fa}
.a-nav.on{background:var(--blue-l);color:var(--blue);border-left-color:var(--blue);font-weight:600}
.a-live{margin-left:auto;background:var(--green);color:#fff;border-radius:10px;padding:1px 8px;font-size:11px;font-weight:600}
.a-sidefoot{padding:12px 16px;border-top:1px solid var(--line)}
.a-overlay{display:none}

/* top bar */
.a-main{flex:1;display:flex;flex-direction:column;min-width:0;height:100%}
.a-top{height:56px;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 24px;flex-shrink:0}
.a-top .l{display:flex;align-items:center;gap:14px;font-weight:600;font-size:15px}
.a-burger{display:flex;background:none;border:0;color:#fff;cursor:pointer;padding:4px;border-radius:4px}
.a-burger:hover{background:var(--navy-2)}
.a-role{background:var(--navy-2);border:1px solid #3a4553;border-radius:var(--r);padding:6px 12px;font-size:13px;white-space:nowrap}
.a-body{flex:1;overflow-y:auto;padding:24px}
.a-h1{font-size:22px;font-weight:600;margin:0 0 4px}
.a-sub{margin:0 0 20px;color:var(--muted)}

/* kpis */
.a-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:16px;margin-bottom:24px}
.a-kpi{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:16px;display:flex;align-items:center;gap:14px;cursor:pointer;
  border-top:3px solid var(--c);transition:box-shadow .15s}
.a-kpi:hover{box-shadow:0 2px 10px rgba(0,0,0,.12)}
.a-kpi i{width:42px;height:42px;border-radius:50%;background:var(--bg-c);color:var(--c);display:grid;place-items:center;flex-shrink:0}
.a-kpi span{display:block;color:var(--muted);font-size:13px}.a-kpi strong{font-size:24px;font-weight:600}

/* generic */
.a-card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:20px;margin-bottom:16px}
.a-card h3{margin:0 0 12px;font-size:16px;font-weight:600}
.a-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px}
.a-search{position:relative;width:100%;max-width:360px}
.a-search svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--muted)}
.a-search input{width:100%;padding:10px 12px 10px 38px;border:1px solid var(--line);border-radius:var(--r);background:#fff;font-size:14px}
.a-search input:focus{border-color:var(--blue);outline:none;box-shadow:0 0 0 2px var(--blue-l)}
.a-empty{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:48px 20px;text-align:center;color:var(--muted)}
.a-err{background:var(--red-l);border:1px solid #f5c2c0;color:#a31515;padding:12px 16px;border-radius:var(--r);margin-bottom:16px}
.a-tw{background:var(--card);border:1px solid var(--line);border-radius:var(--r);overflow-x:auto}
.a-t{width:100%;border-collapse:collapse;text-align:left}
.a-t th{background:#fafafa;color:var(--muted);font-weight:600;font-size:12.5px;padding:12px 16px;border-bottom:1px solid var(--line);white-space:nowrap}
.a-t td{padding:12px 16px;border-bottom:1px solid #f0f0f0;vertical-align:middle}
.a-t tbody tr:hover{background:#fafcff}
.a-t .r{text-align:right;white-space:nowrap}
.a-t .r .a-btn{margin-left:6px}
.a-strong{font-weight:600}.a-mut{color:var(--muted)}.a-price{color:var(--green);font-weight:600}

/* buttons */
.a-btn{border:1px solid var(--line);background:#fff;color:#212121;padding:7px 14px;border-radius:var(--r);font-size:13px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.a-btn:hover{background:#f5f5f5}
.a-btn.p{background:var(--blue);border-color:var(--blue);color:#fff}.a-btn.p:hover{background:var(--blue-d)}
.a-btn.o{background:var(--orange);border-color:var(--orange-d);color:var(--navy)}.a-btn.o:hover{background:var(--orange-d)}
.a-btn.g{background:var(--green);border-color:var(--green);color:#fff}.a-btn.g:hover{filter:brightness(.92)}
.a-btn.d{background:#fff;border-color:#f0b4b2;color:var(--red)}.a-btn.d:hover{background:var(--red-l)}
.a-btn.dd{background:var(--red);border-color:var(--red);color:#fff}
.a-btn.lg{padding:10px 18px;font-size:14px}
.a-link{background:none;border:0;color:var(--blue);font-weight:600;cursor:pointer;padding:0;display:inline-flex;align-items:center;gap:6px;font-size:14px}

/* pills */
.a-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:600;white-space:nowrap}
.a-pill.green{background:var(--green-l);color:#1b5e20}.a-pill.blue{background:var(--blue-l);color:#1a56c4}
.a-pill.amber{background:var(--amber-l);color:var(--amber)}.a-pill.red{background:var(--red-l);color:#a31515}
.a-tabs{display:flex;gap:0;border-bottom:1px solid var(--line);margin-bottom:16px;overflow-x:auto}
.a-tabs button{background:none;border:0;border-bottom:3px solid transparent;padding:10px 18px;font-size:14px;color:var(--muted);cursor:pointer;white-space:nowrap;font-weight:600}
.a-tabs button.on{color:var(--blue);border-bottom-color:var(--blue)}

/* order cards */
.a-order{background:var(--card);border:1px solid var(--line);border-radius:var(--r);margin-bottom:12px}
.a-oh{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 20px;background:#fafafa;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted)}
.a-oh b{display:block;color:var(--text);font-weight:600;font-size:14px}
.a-ob{padding:16px 20px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.a-sel{padding:7px 10px;border:1px solid var(--line);border-radius:var(--r);background:#fff;font-size:13px;min-width:200px}
.a-prog{height:4px;background:#e0e0e0;border-radius:2px;margin:0 20px 16px;overflow:hidden}
.a-prog div{height:100%;background:var(--green)}
.a-grid2{display:grid;grid-template-columns:2fr 1fr;gap:16px}
.a-row{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid #f0f0f0}
.a-sum{display:flex;justify-content:space-between;padding:4px 0;color:var(--muted)}
.a-sum.t{margin-top:8px;padding-top:12px;border-top:1px solid var(--line);color:var(--text);font-weight:600;font-size:16px}
.a-in{width:100%;padding:9px 10px;border:1px solid var(--line);border-radius:var(--r);font-size:14px}
.a-in:focus{border-color:var(--blue);outline:none}.a-in:disabled{background:#f5f5f5}
.a-lab{display:block;font-size:12px;font-weight:600;color:var(--muted);margin-bottom:4px}

/* modals */
.a-modal{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px}
.a-mc{background:#fff;border-radius:var(--r);width:100%;max-height:92vh;overflow-y:auto;box-shadow:0 12px 40px rgba(0,0,0,.3)}
.a-mh{position:sticky;top:0;background:var(--navy);color:#fff;padding:14px 20px;display:flex;justify-content:space-between;align-items:center;z-index:2}
.a-mh b{font-size:17px}.a-mh small{display:block;color:#b8c2cc;font-size:12px}
.a-mh button{background:none;border:0;color:#fff;cursor:pointer}
.a-spec{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1px;background:var(--line);border:1px solid var(--line)}
.a-spec div{background:#fff;padding:10px 12px}.a-spec small{display:block;color:var(--muted);font-size:12px}.a-spec b{font-size:13px;font-weight:600;word-break:break-word}
.a-imgs{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:12px}
.a-imgs div{height:150px;border:1px solid var(--line);border-radius:var(--r);overflow:hidden;background:#fafafa}
.a-imgs img,.a-thumb img{width:100%;height:100%;object-fit:contain}
.a-thumb{width:56px;height:56px;border:1px solid var(--line);border-radius:var(--r);overflow:hidden;background:#fafafa;display:grid;place-items:center;font-size:11px;color:var(--muted)}

/* tracking */
.a-track{display:flex;min-width:820px;padding-bottom:6px}
.a-stop{flex:1;display:flex;flex-direction:column;align-items:center;position:relative;text-align:center;padding:0 4px}
.a-stop::after{content:"";position:absolute;top:14px;left:50%;width:100%;height:3px;background:#e0e0e0;z-index:0}
.a-stop.line::after{background:var(--green)}.a-stop:last-child::after{display:none}
.a-dot{width:30px;height:30px;border-radius:50%;background:#e0e0e0;color:#9e9e9e;display:grid;place-items:center;font-weight:700;font-size:12px;z-index:1}
.a-stop.done .a-dot{background:var(--green);color:#fff}
.a-stop.cur .a-dot{background:var(--blue);box-shadow:0 0 0 4px #bcd3fa}
.a-stop b{font-size:12px;margin-top:8px;color:#9e9e9e;line-height:1.2}.a-stop.done b{color:var(--text)}
.a-stop span{font-size:11px;color:var(--muted);margin-top:3px;line-height:1.2}
.a-stop em{font-style:normal;font-size:10px;color:var(--blue);font-weight:600;margin-top:5px}

/* responsive */
@media (max-width:768px){
  .a-side{position:fixed;top:0;bottom:0;left:0;transform:translateX(-100%);transition:transform .25s;box-shadow:4px 0 24px rgba(0,0,0,.2)}
  .a-side.closed{margin-left:0}
  .a-side.open{transform:none}
  .a-overlay.open{display:block;position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:999}
  .a-top{padding:0 14px}.a-body{padding:16px}.a-grid2{grid-template-columns:1fr}
  .a-hide-m{display:none}
}

/* print invoice */
@media print{
  @page{margin:12mm;size:A4 portrait}
  html,body{background:#fff !important}
  .adm{display:block !important;height:auto !important;overflow:visible !important;background:#fff !important}
  .no-print,.a-modal{display:none !important}
  .invoice-print{display:block !important;width:100%;background:#fff;color:#000;
    -webkit-print-color-adjust:exact;print-color-adjust:exact}
}
.invoice-print{display:none;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#222}
.inv-top{display:flex;justify-content:space-between;gap:24px;padding-bottom:16px;margin-bottom:20px;border-bottom:3px solid #131921}
.inv-brand{font-size:24px;font-weight:800;margin:0 0 6px;color:#131921}
.inv-meta{text-align:right}.inv-meta h2{margin:0 0 8px;font-size:20px;letter-spacing:1px}.inv-meta b{color:#000}
.inv-parties{display:flex;justify-content:space-between;gap:24px;margin-bottom:22px}
.inv-parties>div{flex:1}.inv-parties h4{margin:0 0 4px;font-size:11px;color:#666;text-transform:uppercase;letter-spacing:.5px}
.inv-table{width:100%;border-collapse:collapse;margin-bottom:20px}
.inv-table th{background:#f1f3f6;text-align:left;padding:10px;border-bottom:2px solid #ccc;font-size:12px;text-transform:uppercase}
.inv-table td{padding:10px;border-bottom:1px solid #ddd}.inv-table .num{text-align:right}
.inv-totals{width:300px;margin-left:auto}.inv-totals>div{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eee}
.inv-grand{font-weight:800;font-size:16px;border-top:2px solid #131921;border-bottom:0 !important;margin-top:6px;padding-top:10px !important}
.inv-foot{margin-top:48px;text-align:center;color:#666;font-size:12px}
`;

const SELLER = {
  name: "JCS Group (JCSGlobal)",
  addressLines: ["Current office road, 76-16-53,", "Bhavani Puram, RR Nagar,", "Vijayawada, Andhra Pradesh 520012"],
  email: "tech.support@jcsglobal.in",
  phone: "+91-9090007108",
  gstin: "",
};

/* =========================================================
   TRACKING & STATUS HELPERS
========================================================= */
const TRACKING_STOPS = [
  { title: "Order placed", place: "JCSGlobal, Vijayawada" }, { title: "Payment confirmed", place: "Secure checkout" },
  { title: "Packed & quality checked", place: "JCS warehouse, Vijayawada" }, { title: "Shipped", place: "Vijayawada dispatch centre" },
  { title: "Arrived at hub", place: "Hyderabad, Telangana" }, { title: "In transit", place: "Nagpur, Maharashtra" },
  { title: "Arrived at hub", place: "Surat, Gujarat" }, { title: "Arrived at hub", place: "Delhi" },
  { title: "Out for delivery", place: "Local delivery partner" }, { title: "Delivered", place: "" },
];
const HUB_STOPS = { HUB_1: 5, HUB_2: 6, HUB_3: 7, HUB_4: 8 };
const formatStopTime = (ms) => new Date(ms).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "numeric", minute: "2-digit", hour12: true });

const ORDER_STOPS = [
  { status: "PENDING", label: "1. Order placed" }, { status: "PAID", label: "2. Payment confirmed" },
  { status: "PROCESSING", label: "3. Packed & quality checked" }, { status: "SHIPPED", label: "4. Shipped" },
  { status: "HUB_1", label: "5. Arrived at hub - Hyderabad" }, { status: "HUB_2", label: "6. In transit - Nagpur" },
  { status: "HUB_3", label: "7. Arrived at hub - Surat" }, { status: "HUB_4", label: "8. Arrived at hub - Delhi" },
  { status: "OUT_FOR_DELIVERY", label: "9. Out for delivery" }, { status: "DELIVERED", label: "10. Delivered" },
];
const STATUS_ALIASES = { PLACED: "PENDING", CONFIRMED: "PROCESSING", ACCEPTED: "PROCESSING", PACKED: "PROCESSING", DISPATCHED: "SHIPPED", COMPLETED: "DELIVERED" };
const normalizeStopStatus = (raw) => STATUS_ALIASES[String(raw || "PENDING").trim().toUpperCase()] || String(raw || "PENDING").trim().toUpperCase();
const stopLabel = (raw) => { const code = normalizeStopStatus(raw); if (code === "CANCELLED") return "Cancelled"; const stop = ORDER_STOPS.find((s) => s.status === code); return stop ? stop.label.replace(/^\d+\.\s*/, "") : code; };
const stopsDone = (status) => {
  if (status === "DELIVERED" || status === "COMPLETED") return TRACKING_STOPS.length;
  if (status === "OUT_FOR_DELIVERY") return 9;
  if (HUB_STOPS[status]) return HUB_STOPS[status];
  if (status === "SHIPPED" || status === "DISPATCHED") return 4;
  if (["PROCESSING", "CONFIRMED", "ACCEPTED"].includes(status)) return 3;
  if (status === "PAID") return 2;
  return 1;
};
const pillClass = (status) => {
  const st = String(status || "").toUpperCase();
  if (st === "DELIVERED" || st === "COMPLETED") return "green";
  if (st === "CANCELLED" || st === "REJECTED") return "red";
  if (st === "PENDING" || st === "PROCESSING" || st === "PAID") return "amber";
  return "blue";
};

function TrackingTimeline({ order, status, destination }) {
  const total = TRACKING_STOPS.length;
  if (status === "CANCELLED") return <div className="a-err" style={{ marginTop: 16, marginBottom: 0 }}><b>Shipment tracking</b><div>This order was cancelled.</div></div>;
  const hour = 3600000;
  const done = stopsDone(status);
  return (
    <div style={{ marginTop: 20, overflowX: "auto" }}>
      <div className="a-bar" style={{ marginBottom: 14 }}>
        <b style={{ fontSize: 15 }}>Shipment tracking</b>
        <span className="a-pill blue">{done} of {total} stops completed</span>
      </div>
      <div className="a-track">
        {TRACKING_STOPS.map((stop, i) => {
          const isDone = i < done, isCur = isDone && i === done - 1 && done < total;
          return (
            <div key={i} className={`a-stop${isDone ? " done" : ""}${isCur ? " cur" : ""}${i < done - 1 ? " line" : ""}`}>
              <div className="a-dot">{isDone ? "✓" : i + 1}</div>
              <b>{stop.title}</b>
              <span>{i === total - 1 ? destination : stop.place}</span>
              {isDone && <em>{formatStopTime(Date.now() - (done - i) * hour)}</em>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const NAV = [
  { group: "Operations", items: [["orders", "Live Orders", ShoppingBag, true], ["products", "Products Catalog", Package]] },
  { group: "Logistics & Fleet", items: [["delivery_partners", "Delivery Partners", Truck], ["warehouse", "Warehouse & Dispatch", Warehouse], ["users", "Customers", Users], ["merchants", "Merchants", Store]] },
  { group: "Procurement", items: [["wholesale", "Wholesale Requests", IndianRupee]] },
];
const TITLES = { orders: "Live Orders", delivery_partners: "Delivery Partners", warehouse: "Warehouse & Dispatch", users: "Customers", merchants: "Merchants", products: "Products Catalog", wholesale: "Wholesale Requests" };
const SUBS = { delivery_partners: "Manage registered delivery agents and their assigned cities.", warehouse: "Track dispatch batches and warehouse operations." };

const SearchBox = ({ value, onChange, placeholder }) => (
  <div className="a-search"><Search size={16} /><input type="text" placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} /></div>
);
const Empty = ({ children }) => <div className="a-empty">{children}</div>;
const Field = ({ label, children }) => <div><label className="a-lab">{label}</label>{children}</div>;

export default function Admin() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(localStorage.getItem("adminSidebar") !== "closed");
  const toggleSidebar = () => {
    if (window.innerWidth <= 768) return setIsMobileMenuOpen((v) => !v);
    const next = !sidebarOpen;
    setSidebarOpen(next);
    localStorage.setItem("adminSidebar", next ? "open" : "closed");
  };
  const [activeTab, setActiveTab] = useState(localStorage.getItem("adminActiveTab") || "orders");

  const [users, setUsers] = useState([]);
  const [merchants, setMerchants] = useState([]);
  const [deliveryPartners, setDeliveryPartners] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [wholesaleRequests, setWholesaleRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [approvalFilter, setApprovalFilter] = useState("ALL");
  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);
  const [selectedProductDetails, setSelectedProductDetails] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", role: "", store_name: "", title: "", price: "", stock: "" });
  const [showAddOrderModal, setShowAddOrderModal] = useState(false);
  const [newOrderForm, setNewOrderForm] = useState({ order_id: "", user_name: "", user_email: "", total_amount: "", tracking_number: "", item_title: "", item_price: "", qty: 1 });

  const handleTabChange = (tab) => {
    localStorage.setItem("adminActiveTab", tab);
    setActiveTab(tab);
    setSelectedOrderDetails(null);
    setSelectedProductDetails(null);
    setIsMobileMenuOpen(false);
  };

  /* ---------------- AUTH ---------------- */
  const readStoredUser = () => {
    for (const key of ["jcs_user", "user", "adminUser"]) {
      try { const raw = localStorage.getItem(key); if (!raw) continue; const parsed = JSON.parse(raw); if (parsed && typeof parsed === "object") return parsed; } catch (err) {}
    }
    return {};
  };
  const readStoredToken = () => {
    for (const key of ["jcs_token", "token", "adminToken", "accessToken"]) { const value = localStorage.getItem(key); if (value && value !== "null" && value !== "undefined") return value; }
    return null;
  };

  useEffect(() => {
    const storedUser = readStoredUser(); const storedToken = readStoredToken();
    const adminUser = [user, storedUser].filter(Boolean).find((c) => {
      const email = String(c?.email || "").trim().toLowerCase(); const role = String(c?.role || "").trim().toLowerCase();
      return role === "admin" || email === "thotarushitha22@gmail.com";
    });
    if (!Boolean(storedToken && adminUser)) navigate("/login", { replace: true });
  }, [user, navigate]);

  useEffect(() => { loadData(); }, [activeTab]);
  useEffect(() => { setSearchTerm(""); }, [activeTab]);

  const cleanOrderId = (id) => String(id || "").trim().replace(/^JCS-/i, "");
  const jcsId = (id) => (String(id).startsWith("JCS-") ? id : `JCS-${id}`);
  const fmtDate = (d) => new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });

  /* ---------------- DATA LOAD ---------------- */
  const loadData = async () => {
    setLoading(true); setError(null);
    try {
      let uData = null, mData = null, pData = null, apiOrders = [], dData = null;
      try { uData = await api.get("/admin/users"); } catch (err) {}
      try { mData = await api.get("/admin/merchants"); } catch (err) {}
      try { dData = await api.get("/admin/delivery-partners"); } catch (err) {}

      const apiUsers = Array.isArray(uData?.data) ? uData.data : uData?.data?.users || uData?.data?.data || [];
      const apiMerchants = Array.isArray(mData?.data) ? mData.data : mData?.data?.merchants || mData?.data?.data || [];
      const apiDelivery = Array.isArray(dData?.data) ? dData.data : dData?.data?.users || dData?.data?.data || [];

      const localUsersRegistry = JSON.parse(localStorage.getItem("jcs_users") || "[]");
      const localDeliveryRegistry = JSON.parse(localStorage.getItem("jcs_delivery_partners") || "[]");

      const combinedRegistry = [...localUsersRegistry, ...apiUsers.map((u) => ({ ...u, role: u.role || "buyer" })), ...apiMerchants.map((m) => ({ ...m, role: "merchant" }))];
      const uniqueRegistry = Array.from(new Map(combinedRegistry.map((item) => [item.email || item.id || item._id, item])).values());

      setUsers(uniqueRegistry.filter((u) => u.role !== "merchant" && u.role !== "seller" && u.role !== "admin" && u.role !== "delivery"));
      setMerchants(uniqueRegistry.filter((u) => u.role === "merchant" || u.role === "seller"));

      const combinedDelivery = [...localDeliveryRegistry, ...apiDelivery.map((d) => ({ ...d, role: "delivery" }))];
      setDeliveryPartners(Array.from(new Map(combinedDelivery.map((item) => [item.email || item.id || item._id, item])).values()));

      try { pData = await api.get("/products/admin/all"); } catch (err) { try { pData = await api.get("/products"); } catch (fallbackErr) { pData = null; } }
      const apiProducts = Array.isArray(pData?.data) ? pData.data : Array.isArray(pData?.data?.products) ? pData.data.products : Array.isArray(pData?.data?.data) ? pData.data.data : Array.isArray(pData?.data?.allProducts) ? pData.data.allProducts : [];
      const localProducts = JSON.parse(localStorage.getItem("jcs_products") || "[]");
      setProducts(Array.from(new Map([...localProducts, ...apiProducts].map((p) => [String(p.id || p._id), p])).values()));

      setWholesaleRequests(JSON.parse(localStorage.getItem("jcs_wholesale_submissions") || "[]"));

      try {
        const oData = await api.get("/orders/admin/all");
        apiOrders = Array.isArray(oData?.data) ? oData.data : oData?.data?.orders || oData?.data?.data || oData?.data?.allOrders || [];
      } catch (err) {
        if (err.response?.status === 401) setError("Authentication failed. Please login again with your admin account.");
        apiOrders = [];
      }

      const localOrders = JSON.parse(localStorage.getItem("orders") || "[]");
      const orderMap = new Map();
      localOrders.forEach((order) => { const id = cleanOrderId(order.orderId || order.order_id || order.id); if (id) orderMap.set(id, order); });
      apiOrders.forEach((order) => { const id = cleanOrderId(order.orderId || order.order_id || order.id); if (id) orderMap.set(id, order); });

      setOrders(Array.from(orderMap.values()).map((o) => ({
        order_id: cleanOrderId(o.orderId || o.id || o.order_id),
        user_name: o.shippingName || o.customerName || o.user_name || o.buyer?.name || "Customer",
        user_email: o.shippingEmail || o.customerEmail || o.user_email || o.buyer?.email || "N/A",
        total_amount: Number(o.totalAmount || o.total_amount || o.amount || 0), tracking_number: o.tracking_number || o.trackingNumber || "",
        status: String(o.status || "SHIPPED").toUpperCase(), payment_method: o.payment_method_title || o.paymentMethod || o.payment_method || "Cash on Delivery (COD)",
        created_at: o.created_at || o.createdAt || new Date().toISOString(), shipping_address: o.shippingAddress || o.shipping_address || o.address || "Vijayawada, India",
        items: o.items || o.orderItems || [{ title: "Product Item", qty: 1, price: o.totalAmount || 0 }],
        cancel_reason: o.cancelReason || o.cancel_reason || o.cancellationReason || null,
        delivery_rating: o.deliveryRating ?? o.delivery_rating ?? o.rating ?? null,
        delivery_feedback: o.deliveryFeedback || o.delivery_feedback || o.feedback || null,
      })));
    } catch (err) { setError("Could not connect to the server or fetch records."); } finally { setLoading(false); }
  };

  /* ---------------- EDIT & DELETE ---------------- */
  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setEditForm({ name: item.name || item.username || "", email: item.email || "", role: item.role || "buyer", store_name: item.store_name || "", title: item.title || item.name || "", price: item.price || "", stock: item.stock || "" });
  };
  const handleSaveEdit = async (e) => {
    e.preventDefault();
    const itemId = editingItem.id || editingItem._id || editingItem.email;
    const patch = (list) => list.map((u) => (u.id === itemId || u.email === itemId ? { ...u, ...editForm } : u));
    try {
      if (["users", "merchants", "delivery_partners"].includes(activeTab)) {
        if (activeTab === "users") setUsers(patch(users));
        if (activeTab === "merchants") setMerchants(patch(merchants));
        if (activeTab === "delivery_partners") setDeliveryPartners(patch(deliveryPartners));
        const registry = JSON.parse(localStorage.getItem("jcs_users") || "[]");
        localStorage.setItem("jcs_users", JSON.stringify(patch(registry)));
      } else if (activeTab === "products") {
        if (editingItem._id || editingItem.id) { try { await api.put(`/products/${encodeURIComponent(itemId)}`, editForm); } catch (err) {} }
        const updatedProducts = products.map((p) => (p.id === itemId || p._id === itemId ? { ...p, ...editForm } : p));
        setProducts(updatedProducts);
        localStorage.setItem("jcs_products", JSON.stringify(updatedProducts));
      }
      setEditingItem(null);
    } catch (err) { setError("Failed to save changes."); }
  };
  const handleDelete = async (id, type) => {
    if (!window.confirm(`Are you sure you want to permanently delete this ${type}?`)) return;
    const keep = (list) => list.filter((u) => String(u.id || u.email) !== String(id));
    try {
      if (type === "user" || type === "merchant" || type === "delivery") {
        if (id) { try { await api.delete(`/admin/${type}s/${encodeURIComponent(id)}`); } catch (err) {} }
        localStorage.setItem("jcs_users", JSON.stringify(keep(JSON.parse(localStorage.getItem("jcs_users") || "[]"))));
        if (type === "user") setUsers(keep(users));
        if (type === "merchant") setMerchants(keep(merchants));
        if (type === "delivery") setDeliveryPartners(keep(deliveryPartners));
      } else if (type === "product") {
        if (id) { try { await api.delete(`/products/${encodeURIComponent(id)}`); } catch (err) {} }
        const updatedProducts = products.filter((p) => String(p.id || p._id) !== String(id));
        setProducts(updatedProducts);
        localStorage.setItem("jcs_products", JSON.stringify(updatedProducts));
      }
      alert(`${type.charAt(0).toUpperCase() + type.slice(1)} permanently deleted.`);
    } catch (err) { setError(`Failed to delete the ${type}.`); }
  };

  /* ---------------- ORDER ACTIONS ---------------- */
  const handleOrderStatusChange = async (orderId, newStatus) => {
    const cleanId = cleanOrderId(orderId); const normalizedStatus = String(newStatus).toUpperCase();
    try {
      await api.put(`/orders/${encodeURIComponent(cleanId)}/status`, { status: normalizedStatus });
      setOrders(orders.map((order) => (cleanOrderId(order.order_id) === cleanId ? { ...order, status: normalizedStatus } : order)));
      if (selectedOrderDetails && cleanOrderId(selectedOrderDetails.order_id) === cleanId) setSelectedOrderDetails({ ...selectedOrderDetails, status: normalizedStatus });
    } catch (err) { setError(err.response?.data?.message || "Failed to update order status."); }
  };
  const handleOrderTrackingChange = (orderId, newTrackingNumber) => {
    const id = cleanOrderId(orderId);
    setOrders(orders.map((order) => (cleanOrderId(order.order_id) === id ? { ...order, tracking_number: newTrackingNumber } : order)));
    if (selectedOrderDetails && cleanOrderId(selectedOrderDetails.order_id) === id) setSelectedOrderDetails({ ...selectedOrderDetails, tracking_number: newTrackingNumber });
  };
  const handleCreateOrder = (e) => {
    e.preventDefault();
    if (!newOrderForm.order_id || !newOrderForm.total_amount) return;
    setOrders([{
      order_id: newOrderForm.order_id, user_name: newOrderForm.user_name || "Guest Customer", user_email: newOrderForm.user_email || "N/A",
      total_amount: Number(newOrderForm.total_amount), tracking_number: newOrderForm.tracking_number || "", status: "PENDING", payment_method: "COD",
      created_at: new Date().toISOString(), shipping_address: "Vijayawada, India", items: [{ title: newOrderForm.item_title || "Standard Item", qty: Number(newOrderForm.qty) || 1, price: newOrderForm.item_price || newOrderForm.total_amount }],
      cancel_reason: null, delivery_rating: null, delivery_feedback: null,
    }, ...orders]);
    setNewOrderForm({ order_id: "", user_name: "", user_email: "", total_amount: "", tracking_number: "", item_title: "", item_price: "", qty: 1 });
    setShowAddOrderModal(false);
  };

  const handleWholesaleStatusChange = (id, newStatus) => {
    const updated = wholesaleRequests.map((sub) => (sub.id === id ? { ...sub, status: newStatus } : sub));
    setWholesaleRequests(updated); localStorage.setItem("jcs_wholesale_submissions", JSON.stringify(updated));
  };
  const getProductImages = (product) => {
    const rawImages = Array.isArray(product?.images) ? product.images : [];
    const fallback = product?.image ? [product.image] : [];
    const variantImages = Array.isArray(product?.variants?.images) ? product.variants.images : [];
    return Array.from(new Set([...rawImages, ...variantImages, ...fallback].filter(Boolean).map((i) => String(i).trim()).filter(Boolean)));
  };
  const handleApproveProduct = async (id) => {
    try { await api.put(`/products/admin/${encodeURIComponent(id)}/approve`); await loadData(); alert("Product approved successfully."); } catch (err) { alert(err.response?.data?.message || "Failed to approve product."); }
  };
  const handleRejectProduct = async (id) => {
    const reason = window.prompt("Enter rejection reason:", "Product information is incomplete");
    if (reason === null) return; const trimmedReason = reason.trim();
    if (!trimmedReason) { alert("Please enter a rejection reason."); return; }
    try { await api.put(`/products/admin/${encodeURIComponent(id)}/reject`, { rejectionReason: trimmedReason }); await loadData(); alert("Product rejected successfully."); } catch (err) { alert(err.response?.data?.message || "Failed to reject product."); }
  };

  /* ---------------- FILTERS ---------------- */
  const q = searchTerm.toLowerCase();
  const has = (...vals) => vals.some((v) => String(v || "").toLowerCase().includes(q));
  const prodStatus = (p) => String(p.approvalStatus || "APPROVED").toUpperCase();
  const filteredUsers = users.filter((u) => has(u.name, u.username, u.email));
  const filteredMerchants = merchants.filter((m) => has(m.store_name, m.name, m.email));
  const filteredDelivery = deliveryPartners.filter((d) => has(d.name, d.email, d.city));
  const countBy = (s) => products.filter((p) => prodStatus(p) === s).length;
  const filteredProducts = products.filter((p) => (approvalFilter === "ALL" || prodStatus(p) === approvalFilter) && has(p.title, p.name));
  const filteredOrders = orders.filter((o) => has(o.order_id, o.user_name, o.user_email)).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  const filteredWholesale = wholesaleRequests.filter((w) => has(w.productName, w.userEmail));
  const inWarehouse = orders.filter((o) => ["PENDING", "PAID", "PROCESSING"].includes(String(o.status).toUpperCase()));
  const dispatched = orders.filter((o) => ["SHIPPED", "HUB_1", "HUB_2", "HUB_3", "HUB_4"].includes(String(o.status).toUpperCase()));

  const kpis = [
    ["users", "Total Users", users.length, Users, "#2874f0", "#e8f0fe"],
    ["merchants", "Total Merchants", merchants.length, Store, "#388e3c", "#e6f4ea"],
    ["delivery_partners", "Delivery Agents", deliveryPartners.length, Truck, "#e68a00", "#fff4e0"],
    ["orders", "System Orders", orders.length, ShoppingBag, "#7b1fa2", "#f3e5f5"],
  ];

  const so = selectedOrderDetails;

  return (
    <div className="adm">
      <style>{styles}</style>

      <div className={`a-overlay no-print${isMobileMenuOpen ? " open" : ""}`} onClick={() => setIsMobileMenuOpen(false)} />

      {/* ============ SIDEBAR ============ */}
      <aside className={`a-side no-print${isMobileMenuOpen ? " open" : ""}${sidebarOpen ? "" : " closed"}`}>
        <div className="a-brand">
          <div className="a-logo">JG</div>
          <div><b>Seller Hub</b><small>JCS Global Admin</small></div>
          <button className="a-x" onClick={toggleSidebar} aria-label="Close menu" title="Close menu"><X size={18} /></button>
        </div>
        <nav className="a-navwrap">
          {NAV.map((g) => (
            <div key={g.group}>
              <div className="a-group">{g.group}</div>
              {g.items.map(([key, label, Icon, live]) => (
                <button key={key} className={`a-nav${activeTab === key ? " on" : ""}`} onClick={() => handleTabChange(key)}>
                  <Icon size={18} /> {label}{live && <span className="a-live">LIVE</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="a-sidefoot">
          <button className="a-btn" style={{ width: "100%", justifyContent: "center" }} onClick={() => navigate("/")}><LogOut size={15} /> Back to Store</button>
        </div>
      </aside>

      {/* ============ MAIN ============ */}
      <div className="a-main no-print">
        <header className="a-top">
          <div className="l">
            <button className="a-burger" onClick={toggleSidebar} aria-label="Toggle menu" title="Menu"><Menu size={22} /></button>
            Admin Control Panel
          </div>
          <span className="a-role">Role: Administrator</span>
        </header>

        <main className="a-body">
          <h1 className="a-h1">{TITLES[activeTab] || "Dashboard"}</h1>
          <p className="a-sub">{SUBS[activeTab] || "Manage merchants, products, and track daily operations."}</p>

          <div className="a-kpis">
            {kpis.map(([tab, label, value, Icon, c, bg]) => (
              <div key={tab} className="a-kpi" style={{ "--c": c, "--bg-c": bg }} onClick={() => handleTabChange(tab)}>
                <i><Icon size={20} /></i><div><span>{label}</span><strong>{value}</strong></div>
              </div>
            ))}
          </div>

          {error && <div className="a-err">{error}</div>}

          {/* ===== DELIVERY PARTNERS ===== */}
          {activeTab === "delivery_partners" && (
            <>
              <div className="a-bar"><SearchBox value={searchTerm} onChange={setSearchTerm} placeholder="Search by name, email, or city" /></div>
              {filteredDelivery.length === 0 ? <Empty>No delivery partners found.</Empty> : (
                <div className="a-tw"><table className="a-t" style={{ minWidth: 700 }}>
                  <thead><tr><th>Agent name</th><th>Email</th><th>Assigned city</th><th>Delivered (city)</th><th>Status</th><th className="r">Actions</th></tr></thead>
                  <tbody>{filteredDelivery.map((d, i) => {
                    const deliveredInCity = orders.filter((o) => String(o.status).toUpperCase() === "DELIVERED" && (String(o.shipping_address).toLowerCase().includes(String(d.city || "").toLowerCase()) || String(d.city || "") === "Unassigned")).length;
                    return (
                      <tr key={i}>
                        <td className="a-strong">{d.name || "Agent"}</td><td className="a-mut">{d.email}</td>
                        <td><span className="a-pill blue"><MapPin size={12} /> {d.city || "Unassigned"}</span></td>
                        <td><span className="a-pill green"><CheckCircle size={12} /> {deliveredInCity} delivered</span></td>
                        <td><span className="a-pill green">Active</span></td>
                        <td className="r"><button className="a-btn d" onClick={() => handleDelete(d.id || d.email, "delivery")}>Remove</button></td>
                      </tr>
                    );
                  })}</tbody>
                </table></div>
              )}
            </>
          )}

          {/* ===== WAREHOUSE ===== */}
          {activeTab === "warehouse" && (
            <>
              <div className="a-kpis" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
                <div className="a-card" style={{ borderTop: "3px solid var(--orange)", margin: 0 }}>
                  <h3>In warehouse (packing)</h3><div style={{ fontSize: 34, fontWeight: 600, color: "var(--amber)" }}>{inWarehouse.length}</div>
                  <div className="a-mut">Orders currently being packed and processed.</div>
                </div>
                <div className="a-card" style={{ borderTop: "3px solid var(--blue)", margin: 0 }}>
                  <h3>Dispatch batches (shipped)</h3><div style={{ fontSize: 34, fontWeight: 600, color: "var(--blue)" }}>{dispatched.length}</div>
                  <div className="a-mut">Orders that have left the warehouse and are with couriers.</div>
                </div>
              </div>
              <h3 style={{ margin: "0 0 12px", fontSize: 16 }}>Orders in warehouse</h3>
              {inWarehouse.length === 0 ? <Empty>No orders are waiting in the warehouse.</Empty> : (
                <div className="a-tw"><table className="a-t" style={{ minWidth: 600 }}>
                  <thead><tr><th>Order ID</th><th>Customer</th><th>City</th><th>Status</th></tr></thead>
                  <tbody>{inWarehouse.slice(0, 10).map((o, i) => (
                    <tr key={i}><td className="a-strong" style={{ color: "var(--blue)" }}>{o.order_id}</td><td>{o.user_name}</td><td className="a-mut">{o.shipping_address}</td>
                      <td><span className={`a-pill ${pillClass(o.status)}`}>{stopLabel(o.status)}</span></td></tr>
                  ))}</tbody>
                </table></div>
              )}
            </>
          )}

          {/* ===== USERS ===== */}
          {activeTab === "users" && (
            <>
              <div className="a-bar"><SearchBox value={searchTerm} onChange={setSearchTerm} placeholder="Search customers" /></div>
              {filteredUsers.length === 0 ? <Empty>No users found.</Empty> : (
                <div className="a-tw"><table className="a-t" style={{ minWidth: 500 }}>
                  <thead><tr><th>Name</th><th>Email</th><th>Role</th><th className="r">Actions</th></tr></thead>
                  <tbody>{filteredUsers.map((u, i) => (
                    <tr key={i}><td className="a-strong">{u.name || u.username || "User"}</td><td className="a-mut">{u.email}</td>
                      <td><span className="a-pill blue">{u.role || "buyer"}</span></td>
                      <td className="r"><button className="a-btn" onClick={() => handleOpenEdit(u)}>Edit</button><button className="a-btn d" onClick={() => handleDelete(u.id || u.email, "user")}>Delete</button></td></tr>
                  ))}</tbody>
                </table></div>
              )}
            </>
          )}

          {/* ===== MERCHANTS ===== */}
          {activeTab === "merchants" && (
            <>
              <div className="a-bar"><SearchBox value={searchTerm} onChange={setSearchTerm} placeholder="Search merchants" /></div>
              {filteredMerchants.length === 0 ? <Empty>No merchants found.</Empty> : (
                <div className="a-tw"><table className="a-t" style={{ minWidth: 420 }}>
                  <thead><tr><th>Store name</th><th>Email</th><th className="r">Actions</th></tr></thead>
                  <tbody>{filteredMerchants.map((m, i) => (
                    <tr key={i}><td className="a-strong">{m.store_name || m.name || "Merchant Store"}</td><td className="a-mut">{m.email}</td>
                      <td className="r"><button className="a-btn" onClick={() => handleOpenEdit(m)}>Edit</button><button className="a-btn d" onClick={() => handleDelete(m.id || m.email, "merchant")}>Delete</button></td></tr>
                  ))}</tbody>
                </table></div>
              )}
            </>
          )}

          {/* ===== PRODUCTS ===== */}
          {activeTab === "products" && (
            <>
              <div className="a-bar"><SearchBox value={searchTerm} onChange={setSearchTerm} placeholder="Search products" /></div>
              <div className="a-tabs">
                {[["ALL", `All (${products.length})`], ["PENDING", `Pending (${countBy("PENDING")})`], ["APPROVED", `Approved (${countBy("APPROVED")})`], ["REJECTED", `Rejected (${countBy("REJECTED")})`]].map(([v, label]) => (
                  <button key={v} type="button" className={approvalFilter === v ? "on" : ""} onClick={() => setApprovalFilter(v)}>{label}</button>
                ))}
              </div>
              {filteredProducts.length === 0 ? <Empty>No products found.</Empty> : (
                <div className="a-tw"><table className="a-t" style={{ minWidth: 900 }}>
                  <thead><tr><th>Image</th><th>Product</th><th>Merchant</th><th>Price</th><th>Stock</th><th>Status</th><th className="r">Actions</th></tr></thead>
                  <tbody>{filteredProducts.map((p, i) => {
                    const status = prodStatus(p);
                    const images = getProductImages(p);
                    const merchant = p.merchant?.store_name || p.merchant?.name || p.merchantName || p.store_name || p.createdBy || "-";
                    return (
                      <tr key={p.id || p._id || i}>
                        <td><div className="a-thumb">{images.length > 0 ? <img src={images[0]} alt={p.title} /> : "No image"}</div></td>
                        <td><div className="a-strong">{p.title || p.name || "Product"}</div><div className="a-mut" style={{ fontSize: 12 }}>{p.brand || "-"}</div></td>
                        <td>{merchant}</td><td className="a-price">₹{p.price ?? "-"}</td><td className="a-mut">{p.stock ?? 0}</td>
                        <td><span className={`a-pill ${pillClass(status)}`}>{status}</span></td>
                        <td className="r">
                          <button type="button" className="a-btn p" onClick={() => setSelectedProductDetails(p)}>View</button>
                          <button type="button" className="a-btn" onClick={() => handleOpenEdit(p)}>Edit</button>
                          <button type="button" className="a-btn d" onClick={() => handleDelete(p.id || p._id, "product")}>Delete</button>
                          {status === "PENDING" && <>
                            <button type="button" className="a-btn g" onClick={() => handleApproveProduct(p.id || p._id)}>Approve</button>
                            <button type="button" className="a-btn dd" onClick={() => handleRejectProduct(p.id || p._id)}>Reject</button>
                          </>}
                        </td>
                      </tr>
                    );
                  })}</tbody>
                </table></div>
              )}
            </>
          )}

          {/* ===== WHOLESALE ===== */}
          {activeTab === "wholesale" && (
            <>
              <div className="a-bar"><SearchBox value={searchTerm} onChange={setSearchTerm} placeholder="Search wholesale requests" /></div>
              {filteredWholesale.length === 0 ? <Empty>No wholesale requests found.</Empty> : filteredWholesale.map((w, i) => (
                <div key={i} className="a-card a-bar" style={{ marginBottom: 12 }}>
                  <div>
                    <div className="a-strong" style={{ fontSize: 16 }}>{w.productName || "Wholesale Product"}</div>
                    <div className="a-mut" style={{ marginTop: 4 }}>{w.userEmail} · Qty {w.quantity || 1}</div>
                    <div className="a-mut">Notes: {w.notes || "None"}</div>
                  </div>
                  <select className="a-sel" value={w.status || "Pending"} onChange={(e) => handleWholesaleStatusChange(w.id, e.target.value)}>
                    <option value="Pending">Pending</option><option value="Approved">Approved</option><option value="Rejected">Rejected</option>
                  </select>
                </div>
              ))}
            </>
          )}

          {/* ===== ORDER DETAILS ===== */}
          {activeTab === "orders" && so && (
            <>
              <div className="a-bar">
                <button className="a-link" onClick={() => setSelectedOrderDetails(null)}><ArrowLeft size={16} /> Back to orders</button>
                <button className="a-btn" onClick={() => window.print()}><Printer size={15} /> Print invoice</button>
              </div>
              <div className="a-card">
                <h2 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 600 }}>Order {jcsId(so.order_id)}</h2>
                <div className="a-mut" style={{ marginBottom: 10 }}>Placed on {fmtDate(so.created_at)} · via {so.payment_method}</div>
                <span className={`a-pill ${pillClass(so.status)}`}>{stopLabel(so.status)}</span>
                <TrackingTimeline order={so} status={normalizeStopStatus(so.status)} destination={so.shipping_address} />
              </div>
              <div className="a-grid2">
                <div className="a-card">
                  <h3>Items</h3>
                  {so.items?.map((item, idx) => (
                    <div key={idx} className="a-row">
                      <div><div className="a-strong">{item.title || "Product Item"}</div><div className="a-mut" style={{ fontSize: 12 }}>Qty {item.qty || item.quantity || 1} × ₹{item.price || 0}</div></div>
                      <b>₹{(Number(item.price || 0) * Number(item.qty || item.quantity || 1)).toLocaleString()}</b>
                    </div>
                  ))}
                  {(() => { const total = Number(so.total_amount || 0); const subtotal = Math.round((total / 1.18) * 100) / 100; const gst = Math.round((total - subtotal) * 100) / 100; return (
                    <div style={{ marginTop: 12 }}>
                      <div className="a-sum"><span>Subtotal</span><span>₹{subtotal.toLocaleString("en-IN")}</span></div>
                      <div className="a-sum"><span>GST (18%)</span><span>₹{gst.toLocaleString("en-IN")}</span></div>
                      <div className="a-sum t"><span>Total amount</span><span style={{ color: "var(--blue)" }}>₹{total.toLocaleString("en-IN")}</span></div>
                    </div>); })()}
                </div>
                <div className="a-card">
                  <h3>Customer & shipping</h3>
                  <div className="a-strong">{so.user_name}</div>
                  <div className="a-mut" style={{ marginBottom: 14 }}>{so.user_email}</div>
                  <Field label="Shipping address"><div style={{ marginBottom: 14 }}>{so.shipping_address}</div></Field>
                  <Field label="Tracking number">
                    <input className="a-in" type="text" defaultValue={so.tracking_number || ""} placeholder="Add tracking number" onBlur={(e) => handleOrderTrackingChange(so.order_id, e.target.value)} />
                  </Field>
                </div>
              </div>
            </>
          )}

          {/* ===== ORDERS LIST ===== */}
          {activeTab === "orders" && !so && (
            <>
              <div className="a-bar">
                <SearchBox value={searchTerm} onChange={setSearchTerm} placeholder="Search by order ID, name or email" />
                <button className="a-btn o lg" onClick={() => setShowAddOrderModal(true)}><Plus size={16} /> Add order</button>
              </div>
              {loading ? <Empty>Loading orders…</Empty> : filteredOrders.length === 0 ? <Empty>No orders found.</Empty> : filteredOrders.map((o) => {
                const st = normalizeStopStatus(o.status);
                const pct = st === "CANCELLED" ? 0 : (stopsDone(st) / TRACKING_STOPS.length) * 100;
                return (
                  <div key={o.order_id} className="a-order">
                    <div className="a-oh">
                      <div>Order placed<b>{fmtDate(o.created_at)}</b></div>
                      <div>Total<b>₹{Number(o.total_amount || 0).toLocaleString("en-IN")}</b></div>
                      <div className="a-hide-m">Payment<b>{o.payment_method}</b></div>
                      <div style={{ textAlign: "right" }}>Order # <b style={{ color: "var(--blue)" }}>{jcsId(o.order_id)}</b></div>
                    </div>
                    <div className="a-ob">
                      <div>
                        <span className={`a-pill ${pillClass(st)}`}>{stopLabel(o.status)}</span>
                        <div style={{ marginTop: 8 }}>Customer: <b>{o.user_name}</b> <span className="a-mut">({o.user_email})</span></div>
                      </div>
                      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                        <select className="a-sel" value={st} onChange={(e) => handleOrderStatusChange(o.order_id, e.target.value)} aria-label="Update order status">
                          {ORDER_STOPS.map((s) => <option key={s.status} value={s.status}>{s.label}</option>)}
                          <option value="CANCELLED">Cancelled</option>
                        </select>
                        <button className="a-btn p" onClick={() => setSelectedOrderDetails(o)}>View details</button>
                      </div>
                    </div>
                    <div className="a-prog"><div style={{ width: `${pct}%` }} /></div>
                  </div>
                );
              })}
            </>
          )}
        </main>
      </div>

      {/* ===== PRINTABLE INVOICE (visible only when printing) ===== */}
      {so && (() => {
        const total = Number(so.total_amount || 0);
        const subtotal = Math.round((total / 1.18) * 100) / 100;
        const gst = Math.round((total - subtotal) * 100) / 100;
        const inr = (n) => Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return (
          <div className="invoice-print">
            <div className="inv-top">
              <div className="inv-seller">
                <h1 className="inv-brand">{SELLER.name}</h1>
                {SELLER.addressLines.map((l) => <div key={l}>{l}</div>)}
                <div>{SELLER.email} · {SELLER.phone}</div>
                {SELLER.gstin && <div>GSTIN: {SELLER.gstin}</div>}
              </div>
              <div className="inv-meta">
                <h2>TAX INVOICE</h2>
                <div>Invoice no: <b>{jcsId(so.order_id)}</b></div>
                <div>Date: <b>{fmtDate(so.created_at)}</b></div>
                <div>Payment: <b>{so.payment_method}</b></div>
                {so.tracking_number && <div>Tracking: <b>{so.tracking_number}</b></div>}
              </div>
            </div>
            <div className="inv-parties">
              <div><h4>Billed to</h4><b>{so.user_name}</b><div>{so.user_email}</div></div>
              <div><h4>Shipping address</h4><div>{so.shipping_address}</div></div>
            </div>
            <table className="inv-table">
              <thead><tr><th>#</th><th>Item</th><th className="num">Qty</th><th className="num">Price</th><th className="num">Amount</th></tr></thead>
              <tbody>
                {so.items?.map((item, i) => {
                  const qty = Number(item.qty || item.quantity || 1), price = Number(item.price || 0);
                  return <tr key={i}><td>{i + 1}</td><td>{item.title || "Product Item"}</td><td className="num">{qty}</td><td className="num">₹{inr(price)}</td><td className="num">₹{inr(price * qty)}</td></tr>;
                })}
              </tbody>
            </table>
            <div className="inv-totals">
              <div><span>Subtotal</span><span>₹{inr(subtotal)}</span></div>
              <div><span>GST (18%)</span><span>₹{inr(gst)}</span></div>
              <div className="inv-grand"><span>Total</span><span>₹{inr(total)}</span></div>
            </div>
            <div className="inv-foot">Thank you for shopping with {SELLER.name}.<br />This is a computer-generated invoice and does not require a signature.</div>
          </div>
        );
      })()}

      {/* ===== PRODUCT DETAILS MODAL ===== */}
      {selectedProductDetails && (() => {
        const p = selectedProductDetails;
        const images = getProductImages(p);
        const highlights = Array.isArray(p.highlights) ? p.highlights : String(p.highlights || "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean).map((text) => ({ text }));
        const storage = p.storage || p.variants?.storage || "-";
        const colours = p.colour || p.colors || p.variants?.colors || "-";
        const foundMerchant = [...users, ...merchants].find((u) => String(u.id || u._id) === String(p.merchantId || p.merchant_id));
        const merchantName = p.merchant?.store_name || p.merchant?.storeName || p.merchant?.name || p.merchant_name || p.merchantName || p.store_name || foundMerchant?.store_name || foundMerchant?.name || "Unknown Merchant";
        const merchantEmail = p.merchant?.email || p.merchant_email || p.merchantEmail || foundMerchant?.email || "No Email";
        const details = [["ID", p.id || p._id], ["Title", p.title || p.name], ["Brand", p.brand], ["Category", p.category?.name || p.categoryName || p.categoryId], ["SKU", p.sku], ["Model", p.model], ["Price", p.price != null ? `₹${p.price}` : null], ["MRP", p.mrp != null ? `₹${p.mrp}` : null], ["Stock", p.stock], ["MOQ", p.moq], ["GST", p.gstPercent != null ? `${p.gstPercent}%` : null], ["Colour", Array.isArray(colours) ? colours.join(", ") : colours], ["Storage", Array.isArray(storage) ? storage.join(", ") : storage], ["RAM", p.ram], ["Processor", p.processor], ["Battery", p.battery], ["Network Generation", p.networkGen], ["SIM Slots", p.simSlots], ["Screen Size", p.screenSize], ["Rear Camera", p.rearCamera], ["Front Camera", p.frontCamera], ["Security Features", p.securityFeatures], ["Weight", p.weight], ["Water Resistant", p.waterResistant], ["Fast Charging", p.fastCharging], ["Warranty", p.warranty], ["Approval Status", p.approvalStatus], ["Approved By", p.approvedBy], ["Approved At", p.approvedAt], ["Rejection Reason", p.rejectionReason], ["Merchant ID", p.merchantId], ["Created By", p.createdBy], ["Created At", p.createdAt || p.created_at], ["Updated At", p.updatedAt || p.updated_at]];
        const status = prodStatus(p);
        const close = () => setSelectedProductDetails(null);
        return (
          <div className="a-modal" onClick={close}>
            <div className="a-mc" style={{ maxWidth: 1100 }} onClick={(e) => e.stopPropagation()}>
              <div className="a-mh"><div><b>{p.title || p.name || "Product Details"}</b><small>Merchant product review</small></div><button type="button" onClick={close} aria-label="Close"><X size={22} /></button></div>
              <div style={{ padding: 20 }}>
                <div className="a-card">
                  <h3>Merchant information</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10 }}>
                    <div><b>Merchant:</b> {merchantName}</div><div><b>Email:</b> {merchantEmail}</div><div><b>Merchant ID:</b> {p.merchantId || "-"}</div><div><b>Created by:</b> {p.createdBy || "-"}</div>
                    <div><b>Status:</b> <span className={`a-pill ${pillClass(status)}`}>{status}</span></div>
                  </div>
                </div>
                <div className="a-card">
                  <h3>Product images ({images.length})</h3>
                  {images.length > 0 ? <div className="a-imgs">{images.map((image, i) => <div key={`${image}-${i}`}><img src={image} alt={`${p.title || "Product"} ${i + 1}`} onError={(e) => { e.currentTarget.style.display = "none"; }} /></div>)}</div> : <Empty>No merchant images uploaded for this product.</Empty>}
                </div>
                <div className="a-card">
                  <h3>Product details & specifications</h3>
                  <div className="a-spec">{details.map(([label, value]) => <div key={label}><small>{label}</small><b>{value !== undefined && value !== null && String(value).trim() !== "" ? String(value) : "-"}</b></div>)}</div>
                </div>
                <div className="a-card"><h3>Overview / description</h3><div style={{ whiteSpace: "pre-wrap", lineHeight: 1.6, color: "#424242" }}>{p.overview || p.description || "No overview or description provided."}</div></div>
                <div className="a-card">
                  <h3>Product highlights</h3>
                  {highlights.length > 0 ? <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>{highlights.map((item, i) => <li key={i}>{typeof item === "string" ? item : item.text || item.title || ""}</li>)}</ul> : <div className="a-mut">No highlights provided.</div>}
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, flexWrap: "wrap" }}>
                  {status === "PENDING" && <>
                    <button type="button" className="a-btn g lg" onClick={() => { close(); handleApproveProduct(p.id || p._id); }}>Approve product</button>
                    <button type="button" className="a-btn dd lg" onClick={() => { close(); handleRejectProduct(p.id || p._id); }}>Reject product</button>
                  </>}
                  <button type="button" className="a-btn lg" onClick={close}>Close</button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ===== EDIT MODAL ===== */}
      {editingItem && (
        <div className="a-modal" style={{ zIndex: 1100 }}>
          <div className="a-mc" style={{ maxWidth: 420 }}>
            <div className="a-mh"><b>Edit record</b><button type="button" onClick={() => setEditingItem(null)} aria-label="Close"><X size={20} /></button></div>
            <form onSubmit={handleSaveEdit} style={{ padding: 20, display: "flex", flexDirection: "column", gap: 14 }}>
              {["users", "merchants", "delivery_partners"].includes(activeTab) && <>
                <Field label="Name"><input className="a-in" type="text" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} /></Field>
                <Field label="Email"><input className="a-in" type="email" value={editForm.email} disabled /></Field>
              </>}
              {activeTab === "products" && <>
                <Field label="Product title"><input className="a-in" type="text" value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} /></Field>
                <Field label="Price (₹)"><input className="a-in" type="number" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} /></Field>
                <Field label="Stock"><input className="a-in" type="number" value={editForm.stock} onChange={(e) => setEditForm({ ...editForm, stock: e.target.value })} /></Field>
              </>}
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                <button type="button" className="a-btn lg" onClick={() => setEditingItem(null)}>Cancel</button>
                <button type="submit" className="a-btn p lg">Save changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===== ADD ORDER MODAL ===== */}
      {showAddOrderModal && (
        <div className="a-modal" style={{ zIndex: 1100 }}>
          <div className="a-mc" style={{ maxWidth: 460 }}>
            <div className="a-mh"><b>Add manual order</b><button type="button" onClick={() => setShowAddOrderModal(false)} aria-label="Close"><X size={20} /></button></div>
            <form onSubmit={handleCreateOrder} style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
              <Field label="Order ID"><input className="a-in" type="text" required placeholder="e.g. 1001" value={newOrderForm.order_id} onChange={(e) => setNewOrderForm({ ...newOrderForm, order_id: e.target.value })} /></Field>
              <Field label="Customer name"><input className="a-in" type="text" placeholder="John Doe" value={newOrderForm.user_name} onChange={(e) => setNewOrderForm({ ...newOrderForm, user_name: e.target.value })} /></Field>
              <Field label="Customer email"><input className="a-in" type="email" placeholder="john@example.com" value={newOrderForm.user_email} onChange={(e) => setNewOrderForm({ ...newOrderForm, user_email: e.target.value })} /></Field>
              <Field label="Item title"><input className="a-in" type="text" placeholder="Product name" value={newOrderForm.item_title} onChange={(e) => setNewOrderForm({ ...newOrderForm, item_title: e.target.value })} /></Field>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <Field label="Total amount (₹)"><input className="a-in" type="number" required placeholder="500" value={newOrderForm.total_amount} onChange={(e) => setNewOrderForm({ ...newOrderForm, total_amount: e.target.value, item_price: e.target.value })} /></Field>
                <Field label="Quantity"><input className="a-in" type="number" value={newOrderForm.qty} onChange={(e) => setNewOrderForm({ ...newOrderForm, qty: e.target.value })} /></Field>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 6 }}>
                <button type="button" className="a-btn lg" onClick={() => setShowAddOrderModal(false)}>Cancel</button>
                <button type="submit" className="a-btn o lg">Create order</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}