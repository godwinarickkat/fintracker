// src/components/TopBar.jsx
import React from "react";

export default function TopBar({ title }) {
    return (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <h2 style={{ margin: 0 }}>{title}</h2>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input placeholder="Search..." style={{ padding: "8px 10px", borderRadius: 10, border: "1px solid var(--border)", background: "transparent", color: "var(--text)" }} />
            </div>
        </div>
    );
}
