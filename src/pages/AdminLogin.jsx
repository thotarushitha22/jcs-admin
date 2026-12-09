import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const css = `
.al{min-height:100vh;background:#f1f3f6;display:flex;flex-direction:column;font-family:Inter,Roboto,"Segoe UI",Arial,sans-serif;color:#212121;font-size:14px}
.al *{box-sizing:border-box}
.al-top{background:#131921;border-bottom:3px solid #ff9f00;color:#fff;padding:14px 24px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:16px}
.al-logo{width:30px;height:30px;border-radius:4px;background:#ff9f00;color:#131921;display:grid;place-items:center;font-weight:800;font-size:13px}
.al-main{flex:1;display:flex;align-items:center;justify-content:center;padding:24px 16px}
.al-card{background:#fff;border:1px solid #e0e0e0;border-radius:4px;padding:32px;width:100%;max-width:400px;box-shadow:0 2px 12px rgba(0,0,0,.08)}
.al-card h1{margin:0 0 4px;font-size:24px;font-weight:600}
.al-sub{margin:0 0 20px;color:#757575}
.al-err{background:#fdecea;border:1px solid #f5c2c0;color:#a31515;padding:10px 12px;border-radius:4px;margin-bottom:16px}
.al label{display:block;font-size:13px;font-weight:600;margin-bottom:6px}
.al input{width:100%;padding:11px 12px;border:1px solid #bdbdbd;border-radius:4px;font-size:14px;margin-bottom:16px}
.al input:focus{border-color:#2874f0;outline:none;box-shadow:0 0 0 3px #e8f0fe}
.al-btn{width:100%;padding:12px;border:1px solid #e68a00;border-radius:4px;background:#ff9f00;color:#131921;font-weight:600;font-size:15px;cursor:pointer}
.al-btn:hover:not(:disabled){background:#e68a00}.al-btn:disabled{opacity:.6;cursor:not-allowed}
.al-back{display:block;margin:20px auto 0;background:none;border:0;color:#2874f0;font:inherit;cursor:pointer}
.al-back:hover{text-decoration:underline}
`;

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", { email, password });
      const data = response.data;

      const token = data.token;
      if (!token) throw new Error("No authentication token received from server.");

      localStorage.setItem("token", token);
      if (data.user) localStorage.setItem("user", JSON.stringify(data.user));

      const user = data.user;
      if (user && user.role && user.role.toLowerCase() !== "admin") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setError("Access denied. You are not an administrator.");
        return;
      }

      navigate("/admin");
    } catch (err) {
      if (err.response) {
        setError(err.response.data?.message || "Invalid email or password.");
      } else {
        setError("Unable to connect to the server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="al">
      <style>{css}</style>
      <div className="al-top"><div className="al-logo">JG</div>JCS Global Seller Hub</div>
      <div className="al-main">
        <div className="al-card">
          <h1>Admin sign in</h1>
          <p className="al-sub">Sign in to manage orders, products and merchants</p>

          {error && <div className="al-err" role="alert">{error}</div>}

          <form onSubmit={handleLogin}>
            <label htmlFor="al-email">Email</label>
            <input id="al-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <label htmlFor="al-pass">Password</label>
            <input id="al-pass" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit" className="al-btn" disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
          </form>

          <button type="button" className="al-back" onClick={() => navigate("/")}>&larr; Back to store</button>
        </div>
      </div>
    </div>
  );
}