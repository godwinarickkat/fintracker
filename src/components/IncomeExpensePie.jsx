import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function IncomeExpensePie({ summary }) {
    const data = {
        labels: ["Income", "Expense"],
        datasets: [
            {
                label: "Income vs Expense",
                data: [summary.totalIncome, summary.totalExpense],
                backgroundColor: [
                    "rgba(16, 185, 129, 0.85)",   // green
                    "rgba(244, 63, 94, 0.85)"     // red
                ],
                borderWidth: 1
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "bottom"
            }
        }
    };

    return (
        <div style={{ width: "100%", height: 260 }}>
            <Pie data={data} options={options} />
        </div>
    );
}
