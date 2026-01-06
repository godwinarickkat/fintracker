// src/components/Sidebar.jsx
import { FaTachometerAlt, FaWallet, FaBoxOpen, FaFileInvoiceDollar, FaChartPie, FaCog } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import React from "react";

export default function Sidebar() {
    const navigate = useNavigate();
    const loc = useLocation();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    const items = [
        { key: "/dashboard", icon: <FaTachometerAlt />, label: "Dashboard" },
        { key: "/transactions", icon: <FaFileInvoiceDollar />, label: "Transactions" },
        { key: "/accounts", icon: <FaWallet />, label: "Accounts" },
        { key: "/categories", icon: <FaWallet />, label: "Category" },
        { key: "/products", icon: <FaBoxOpen />, label: "Products" },
        { key: "/sales", icon: <FaFileInvoiceDollar />, label: "Sales" },
        { key: "/reports", icon: <FaChartPie />, label: "Reports" },

    ];

    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="logo">FM</div>
                <h1>FinMate</h1>
            </div>

            <nav className="side-menu">
                {items.map(i => (
                    <div
                        key={i.key}
                        className={`side-item ${loc.pathname.startsWith(i.key) ? "active" : ""}`}
                        onClick={() => navigate(i.key)}
                    >
                        <div style={{ width: 20 }}>{i.icon}</div>
                        <div style={{ fontSize: 14, fontWeight: 700 }}>{i.label}</div>
                    </div>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <div style={{
                        width: 36, height: 36, borderRadius: 8,
                        background: "linear-gradient(135deg,var(--accent),var(--accent-2))",
                        display: "grid", placeItems: "center",
                        color: "var(--accent-contrast)"
                    }}>
                        {(
                            localStorage.getItem("userName")?.charAt(0) ||
                            localStorage.getItem("userEmail")?.charAt(0)
                        ).toUpperCase()}
                    </div>
                    <div>
                        <div style={{ fontWeight: 700, color: "var(--text)" }}>{localStorage.getItem("userName") || "User"}</div>
                        <div style={{ fontSize: 12, color: "var(--muted)" }}>Personal</div>
                    </div>
                </div>

                <div style={{ fontSize: 12, color: "var(--muted)" }}>v1.0</div>
            </div>

            {/* 🔥 LOGOUT BUTTON BELOW FOOTER */}
            <button
                onClick={logout}
                style={{
                    marginTop: "16px",
                    width: "100%",
                    padding: "10px",
                    borderRadius: "10px",
                    border: "1px solid var(--border)",
                    background: "transparent",
                    color: "var(--text)",
                    cursor: "pointer",
                    fontWeight: 700
                }}
            >
                Logout
            </button>
        </aside>
    );
}
