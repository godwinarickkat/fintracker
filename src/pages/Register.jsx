// src/pages/Register.jsx
import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import bg from "../assets/images/login.jpg";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    organizationName: "",
  });

  const submit = async () => {
    try {
      const res = await api.post("/auth/register", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userName", res.data.name);
      localStorage.setItem("userEmail", res.data.email);

      navigate("/");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", backgroundColor: "#ffffff" }}>

      {/* LEFT SECTION (Branding) */}
      <div
        style={{
          flex: 1,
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
          Register your business, manage accounts, track sales and gain insights
          using our intelligent financial dashboard.
        </p>
      </div>

      {/* RIGHT SECTION (Image + Card) */}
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
          borderRadius: "350px 0px 0px 350px",
        }}
      >
        {/* GLASS REGISTER CARD */}
        <div
          style={{
            width: 420,
            padding: 24,
            borderRadius: 12,
            background: "rgba(255, 255, 255, 0.18)", // light glass background
            backdropFilter: "blur(6px)",
            boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
          }}
        >
          <h2 style={{ marginTop: 0, marginBottom: 15, color: "#000" }}>
            Create Account
          </h2>

          <div style={{ display: "grid", gap: 12 }}>
            <input
              className="input"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="input"
              placeholder="Organization Name"
              value={form.organizationName}
              onChange={(e) =>
                setForm({ ...form, organizationName: e.target.value })
              }
            />

            <input
              className="input"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              className="input"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <button className="btn ghost" onClick={() => navigate("/")}>
                Back
              </button>

              <button className="btn primary" onClick={submit}>
                Register
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
