// src/pages/Login.jsx
import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import bg from "../assets/images/login.jpg";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userName", res.data.name);
      localStorage.setItem("userEmail", res.data.email);
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", backgroundColor: "#ffffff" }}>

      {/* LEFT DIV = Website moto */}
      <div
        style={{
          flex: 1,
          background: "#ffffff",
          padding: "40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <h1 style={{ fontSize: "38px", marginBottom: "20px", color: "#1E2A55" }}>
          FinMate
        </h1>
        <p style={{ fontSize: "18px", lineHeight: "28px", color: "#555" }}>
          Track sales, manage inventory, and gain real-time insights into
          dealership performance with our advanced analytics dashboard.
        </p>
      </div>

      {/* RIGHT DIV = Image + Login Card on top */}
      <div
        style={{
          flex: 2,
          position: "relative",
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          // backgroundCo: "#ffffff",
          borderRadius: "350px 0px 0px 350px"
        }}
      >

        {/* LOGIN CARD OVER IMAGE */}
        <div
          style={{
            width: 420,
            height: 300,
            padding: 24,
            borderRadius: 12,
            background: "rgba(255, 255, 255, 0.15)", // Transparent
            backdropFilter: "blur(4px)", // Glass effect
            boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          }}
        >
          <h2 style={{ marginTop: 0, color: "#000" }}>Sign In</h2>

          <div style={{ display: "grid", gap: 12 }}>
            <input
              className="input"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <button className="btn ghost" onClick={() => navigate("/register")}>
                Register
              </button>
              <button className="btn primary" onClick={submit}>
                Sign in
              </button>
            </div>
          </div>
        </div>
      </div>
    </div >
  );
}
