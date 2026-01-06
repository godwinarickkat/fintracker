// src/pages/SaleDetails.jsx
import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/theme-dark-green.css";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

export default function SaleDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [sale, setSale] = useState(null);
    const invoiceRef = useRef();

    useEffect(() => { load(); }, []);
    const load = async () => { const res = await api.get(`/sales/${id}`); setSale(res.data); };

    const downloadPdf = async () => {
        if (!invoiceRef.current) return;
        const canvas = await html2canvas(invoiceRef.current, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(`invoice-${sale.saleId}.pdf`);
    };

    if (!sale) return <div className="main"><div className="card">Loading...</div></div>;

    return (
        <div className="main">
            <div className="card" ref={invoiceRef} style={{ maxWidth: 760 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <h3>Invoice #{sale.saleId}</h3>
                        <div style={{ color: "var(--muted)" }}>Date: {sale.date}</div>
                    </div>
                    <div>
                        <div style={{ fontWeight: 700, color: "var(--accent)" }}>FinMate</div>
                    </div>
                </div>

                <div style={{ marginTop: 12 }}>
                    <p><strong>Description:</strong> {sale.description || "-"}</p>
                </div>

                <h4>Items</h4>
                <table className="table">
                    <thead><tr><th>Product</th><th>Qty</th><th>Unit</th><th>Total</th></tr></thead>
                    <tbody>
                        {sale.items.map((it, idx) => (
                            <tr key={idx}>
                                <td>{it.productName}</td>
                                <td>{it.quantity}</td>
                                <td>₹ {it.unitPrice}</td>
                                <td>₹ {it.totalPrice}</td>
                            </tr>
                        ))}
                        <tr><td colSpan="3" style={{ textAlign: "right", fontWeight: 700 }}>Total</td><td style={{ fontWeight: 700 }}>₹ {sale.totalAmount}</td></tr>
                    </tbody>
                </table>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 12 }}>
                    <button className="btn" onClick={() => navigate("/sales")}>Back</button>
                    <button className="btn primary" onClick={downloadPdf}>Download PDF</button>
                </div>
            </div>
        </div>
    );
}
