import React, { useState } from "react";
import FormLayout from "../components/FormLayout";

export default function Employment({ next, back }) {
  const [employmentType, setEmploymentType] = useState("");

  return (
    <FormLayout title="Employment Details">

      {/* Employment Type */}
      <select
        value={employmentType}
        onChange={(e) => setEmploymentType(e.target.value)}
      >
        <option value="">Select Employment Type</option>
        <option value="Private">Private Employee</option>
        <option value="Government">Government Employee</option>
        <option value="Self">Self Employed</option>
      </select>

      {/* 👇 PRIVATE / GOVT EMPLOYEE */}
      {(employmentType === "Private" || employmentType === "Government") && (
        <>
          <input placeholder="Employer / Company Name" />
          <input placeholder="Job Title" />
          <input placeholder="Monthly Income" />
          <input placeholder="Existing Liabilities (Optional)" />
        </>
      )}

      {/* 👇 SELF EMPLOYED */}
      {employmentType === "Self" && (
        <>
          <input placeholder="Business Name" />
          <input placeholder="Business Type" />
          <input placeholder="Annual Income" />
          <input placeholder="Existing Liabilities (Optional)" />
        </>
      )}

      {/* Buttons */}
      <div className="button-group">
        <button onClick={back}>Back</button>
        <button onClick={next}>Next</button>
      </div>

    </FormLayout>
  );
}