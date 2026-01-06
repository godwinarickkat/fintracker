import React, { useState } from "react";
import api from "../services/api";
import { Bar, Pie } from "react-chartjs-2";

export default function Reports() {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchReport = async () => {
        if (!startDate || !endDate) {
            alert("Please select both dates");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const res = await api.get("/reports/financial-summary", {
                params: { startDate, endDate },
            });

            setSummary(res.data);
        } catch (err) {
            console.error(err);
            setError("Failed to load report.");
        }

        setLoading(false);
    };

    return (
        <div className="main">
            <div className="top-row">
                <div className="page-title">
                    <h2>Financial Report</h2>
                </div>
            </div>

            {/* FILTER BAR */}
            <div className="card" style={{ width: "fit-content", padding: 20, display: "flex", gap: 20 }}>

                <div className="form-row" style={{ flexDirection: "column" }}>
                    <label style={{ color: "var(--muted)", fontSize: 13 }}>Start Date</label>
                    <input
                        type="date"
                        className="input"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                </div>

                <div className="form-row" style={{ flexDirection: "column" }}>
                    <label style={{ color: "var(--muted)", fontSize: 13 }}>End Date</label>
                    <input
                        type="date"
                        className="input"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                </div>

                <button
                    className="btn primary"
                    onClick={fetchReport}
                    style={{ alignSelf: "end" }}
                >
                    {loading ? "Loading..." : "Generate"}
                </button>
            </div>

            {/* ERRORS */}
            {error && <p style={{ color: "var(--danger)", marginTop: 10 }}>{error}</p>}

            {/* SUMMARY CARDS */}
            {summary && (
                <div className="grid" style={{ marginTop: 20 }}>

                    <div className="summary-card card">
                        <div className="metric">
                            <div className="label">Total Income</div>
                            <div className="value">₹{summary.totalIncome}</div>
                        </div>
                        <div className="icon">💰</div>
                    </div>

                    <div className="summary-card card">
                        <div className="metric">
                            <div className="label">Total Expense</div>
                            <div className="value" style={{ color: "var(--danger)" }}>
                                ₹{summary.totalExpense}
                            </div>
                        </div>
                        <div className="icon">📉</div>
                    </div>

                    <div className="summary-card card">
                        <div className="metric">
                            <div className="label">Net Profit</div>
                            <div
                                className="value"
                                style={{ color: summary.netProfit >= 0 ? "var(--accent)" : "var(--danger)" }}
                            >
                                ₹{summary.netProfit}
                            </div>
                        </div>
                        <div className="icon">📊</div>
                    </div>

                </div>
            )}

            {/* CHARTS */}
            {summary && (
                <div className="grid" style={{ marginTop: 20 }}>

                    {/* BAR CHART */}
                    <div className="panel-large card">
                        <h3 style={{ marginTop: 0 }}>Income vs Expense vs Profit</h3>
                        <Bar
                            data={{
                                labels: ["Income", "Expense", "Profit"],
                                datasets: [
                                    {
                                        label: "Amount (₹)",
                                        data: [
                                            summary.totalIncome,
                                            summary.totalExpense,
                                            summary.netProfit,
                                        ],
                                        backgroundColor: [
                                            "rgba(16,185,129,0.6)",     // emerald
                                            "rgba(244,63,94,0.6)",      // red
                                            "rgba(59,130,246,0.6)",     // blue
                                        ],
                                        borderColor: ["#10b981", "#f43f5e", "#3b82f6"],
                                        borderWidth: 2,
                                    }
                                ],
                            }}
                        />
                    </div>

                    {/* PIE CHART */}
                    <div className="panel-large card">
                        <h3 style={{ marginTop: 0 }}>Income vs Expense</h3>
                        <Pie
                            data={{
                                labels: ["Income", "Expense"],
                                datasets: [
                                    {
                                        data: [
                                            summary.totalIncome,
                                            summary.totalExpense,
                                        ],
                                        backgroundColor: [
                                            "rgba(16,185,129,0.6)",
                                            "rgba(244,63,94,0.6)",
                                        ],
                                        borderColor: ["#10b981", "#f43f5e"],
                                        borderWidth: 2,
                                    }
                                ],
                            }}
                        />
                    </div>

                </div>
            )}
        </div>
    );
}
