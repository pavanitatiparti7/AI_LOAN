import React from "react";

export default function LoanResult() {
  const approved = Math.random() > 0.3;
  const score = Math.floor(Math.random() * 20 + 80);

  return (
    <div className="form-container">
      <h2>Loan Result</h2>

      {approved ? (
        <>
          <h3 style={{ color: "green" }}>✅ Loan Approved</h3>
          <p>Approval Score: {score}%</p>
          <p>Eligible Amount: ₹2,00,000</p>
        </>
      ) : (
        <>
          <h3 style={{ color: "red" }}>❌ Loan Rejected</h3>
          <p>Please improve your financial profile.</p>
        </>
      )}
    </div>
  );
}