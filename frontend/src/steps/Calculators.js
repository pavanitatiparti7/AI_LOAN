import React, { useState } from "react";
import FormLayout from "../components/FormLayout";

export default function Calculators({ next, back }) {

  // EMI states
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [emi, setEmi] = useState(null);

  // Eligibility states
  const [income, setIncome] = useState("");
  const [expenses, setExpenses] = useState("");
  const [eligibility, setEligibility] = useState("");

  // ✅ EMI Calculation
  const calculateEMI = () => {
    const P = parseFloat(amount);
    const r = parseFloat(rate) / 12 / 100;
    const n = parseFloat(tenure) * 12;

    if (!P || !r || !n) {
      alert("Please fill all EMI fields");
      return;
    }

    const emiValue =
      (P * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);

    setEmi(emiValue.toFixed(2));
  };

  // ✅ Eligibility Calculation (simple logic)
  const checkEligibility = () => {
    const monthlyIncome = parseFloat(income);
    const monthlyExpenses = parseFloat(expenses);

    if (!monthlyIncome || !monthlyExpenses) {
      alert("Please fill eligibility fields");
      return;
    }

    const available = monthlyIncome - monthlyExpenses;

    if (available >= monthlyIncome * 0.4) {
      setEligibility("Eligible");
    } else {
      setEligibility("Not Eligible");
    }
  };

  return (
    <FormLayout title="Loan Calculators">

      {/* EMI Section */}
      <h3>EMI Calculator</h3>

      <input
        placeholder="Loan Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        placeholder="Interest Rate (%)"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
      />
      <input
        placeholder="Tenure (Years)"
        value={tenure}
        onChange={(e) => setTenure(e.target.value)}
      />

      <button onClick={calculateEMI}>Calculate EMI</button>

      {emi && (
        <p style={{ marginTop: "10px", fontWeight: "bold" }}>
          EMI: ₹ {emi}
        </p>
      )}

      <hr style={{ margin: "20px 0" }} />

      {/* Eligibility Section */}
      <h3>Loan Eligibility</h3>

      <input
        placeholder="Monthly Income"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
      />
      <input
        placeholder="Monthly Expenses"
        value={expenses}
        onChange={(e) => setExpenses(e.target.value)}
      />

      <button onClick={checkEligibility}>
        Check Eligibility
      </button>

      {eligibility && (
        <p style={{ marginTop: "10px", fontWeight: "bold" }}>
          {eligibility}
        </p>
      )}

      {/* Navigation */}
      <div className="button-group">
        <button onClick={back}>Back</button>
        <button
  onClick={() =>
    next({
      emi,
      income,
      expenses
    })
  }
>
  Next
</button>
      </div>

    </FormLayout>
  );
}