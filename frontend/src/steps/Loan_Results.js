import React from "react";
import FormLayout from "../components/FormLayout";

export default function LoanResult({ loanData }) {

  const { emi = 0, income = 0, expenses = 0 } = loanData;

  const monthlyIncome = parseFloat(income) || 0;
  const monthlyExpenses = parseFloat(expenses) || 0;
  const emiValue = parseFloat(emi) || 0;

  // 💡 Available income after expenses
  const available = monthlyIncome - monthlyExpenses;

  // 💡 EMI should not exceed 40% of income
  const emiLimit = monthlyIncome * 0.4;

  let status = "Rejected";
  let color = "red";
  let score = 40;
  let reason = "Insufficient income or high financial burden.";

  if (available > emiValue && emiValue <= emiLimit) {
    status = "Approved";
    color = "green";
    score = 80;
    reason = "Your income and EMI are within acceptable limits.";
  }

  return (
    <FormLayout title="Loan Result">

      {/* Status */}
      <h2 style={{ color, marginBottom: "15px" }}>
        {status}
      </h2>

      {/* Score */}
      <p style={{ fontSize: "18px", marginBottom: "10px" }}>
        Score: <strong>{score}%</strong>
      </p>

      {/* Details */}
      <p style={{ fontSize: "14px" }}>
        EMI: ₹ {emiValue}
      </p>
      <p style={{ fontSize: "14px" }}>
        Available Income: ₹ {available}
      </p>

      {/* Reason */}
      <p style={{ marginTop: "10px", color: "#555" }}>
        {reason}
      </p>

    </FormLayout>
  );
}