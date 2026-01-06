// src/components/IncomeExpenseChart.jsx
import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function IncomeExpenseChart({ data }) {
    // data = { labels: [], income: [], expense: [] }
    const chartData = {
        labels: data?.labels || ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
            { label: "Income", data: data?.income || [10, 20, 30, 40, 35, 50], backgroundColor: "rgba(16,185,129,0.9)" },
            { label: "Expense", data: data?.expense || [8, 18, 25, 38, 30, 45], backgroundColor: "rgba(244,63,94,0.9)" },
        ]
    };

    const options = { responsive: true, maintainAspectRatio: false };

    return <div style={{ height: 240 }}><Bar data={chartData} options={options} /></div>;
}
