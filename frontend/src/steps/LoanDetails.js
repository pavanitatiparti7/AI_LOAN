import React from "react";
import FormLayout from "../components/FormLayout";

export default function LoanDetails({ next, back, profession }) {
  return (
    <FormLayout title="Loan Details">

      <input placeholder="Loan Amount" />

      <select>
        <option value="">Select Education</option>
        <option>Undergraduate</option>
        <option>Postgraduate</option>
        <option>Professional</option>
      </select>

      <input placeholder="Tenure (Years)" />

      <select>
        <option value="">Select Interest Type</option>
        <option>Fixed</option>
        <option>Floating</option>
      </select>

      {profession === "Student" && (
        <input placeholder="Parent Name / Income" />
      )}

      <div className="button-group">
        <button type="button" onClick={back}>Back</button>
        <button type="button" onClick={next}>Next</button>
      </div>

    </FormLayout>
  );
}