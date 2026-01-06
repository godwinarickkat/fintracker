import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CategoryPie({ data }) {

    const chartData = {
        labels: data.map(d => d.categoryName),
        datasets: [
            {
                label: "Expenses",
                data: data.map(d => d.totalExpense),
                backgroundColor: [
                    "#FF6384", "#36A2EB", "#FFCE56",
                    "#4BC0C0", "#9966FF", "#FF9F40",
                    "#1ABC9C", "#F39C12", "#8E44AD"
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
        <div style={{ height: 260 }}>
            <Pie data={chartData} options={options} />
        </div>
    );
}
