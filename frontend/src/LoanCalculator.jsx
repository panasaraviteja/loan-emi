import React, { useState } from "react";

export default function LoanCalculator() {
  const [form, setForm] = useState({
    loanAmount: 100000,
    partPaymentMonth: 2,
    partPaymentAmount: 20000,
    annualRate: 10,
    originalMonths: 12,
    mode: "emi",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: Number(value) || value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      loanAmount: Number(form.loanAmount),
      annualRate: Number(form.annualRate),
      originalMonths: Number(form.originalMonths),
      partPaymentMonth: Number(form.partPaymentMonth),
      partPaymentAmount: Number(form.partPaymentAmount),
      mode: form.mode,
    };

    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/loan/part-payment`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});

      if (!response.ok) throw new Error("Network response was not ok");

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Error fetching data:", err);
      alert("Failed to fetch from backend. Check console.");
    }
  };
  const inputStyle = {
    padding: "8px",
    margin: "5px 0 15px 0",
    width: "100%",
    maxWidth: "300px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  };

  const labelStyle = { display: "block", fontWeight: "bold", marginTop: "10px" };

  const buttonStyle = {
    padding: "10px 20px",
    marginTop: "10px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    cursor: "pointer",
  };

  const tableStyle = {
    borderCollapse: "collapse",
    width: "100%",
    marginTop: "20px",
  };

  const thStyle = {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px",
  };

  const tdStyle = {
    padding: "8px",
    textAlign: "center",
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", color: "#333" }}>Loan Part Payment Calculator</h2>
      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>Loan Amount:</label>
        <input type="number" name="loanAmount" value={form.loanAmount} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Part Payment Month:</label>
        <input type="number" name="partPaymentMonth" value={form.partPaymentMonth} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Part Payment Amount:</label>
        <input type="number" name="partPaymentAmount" value={form.partPaymentAmount} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Annual Rate (%):</label>
        <input type="number" name="annualRate" value={form.annualRate} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Original Months:</label>
        <input type="number" name="originalMonths" value={form.originalMonths} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Mode:</label>
        <select name="mode" value={form.mode} onChange={handleChange} style={inputStyle}>
          <option value="emi">EMI</option>
          <option value="tenure">Tenure</option>
        </select>

        <button type="submit" style={buttonStyle}>Calculate</button>
      </form>

      {result && result.schedule && (
        <div>
          <h3 style={{ marginTop: "30px", textAlign: "center", color: "#333" }}>Amortization Schedule</h3>
          <table style={tableStyle} border="1">
            <thead>
              <tr>
                <th style={thStyle}>Month</th>
                <th style={thStyle}>EMI</th>
                <th style={thStyle}>Interest</th>
                <th style={thStyle}>Principal</th>
                <th style={thStyle}>Balance</th>
              </tr>
            </thead>
            <tbody>
              {result.schedule.map((item, idx) => (
                <tr key={item.month} style={{ backgroundColor: idx % 2 === 0 ? "#f2f2f2" : "#fff" }}>
                  <td style={tdStyle}>{item.month}</td>
                  <td style={tdStyle}>{item.emi}</td>
                  <td style={tdStyle}>{item.interest}</td>
                  <td style={tdStyle}>{item.principal}</td>
                  <td style={tdStyle}>{item.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
