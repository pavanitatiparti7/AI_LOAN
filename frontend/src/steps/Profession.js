import React, { useState } from "react";
import FormLayout from "../components/FormLayout";

export default function Profession({ next, back }) {
  const [profession, setProfession] = useState("");

  return (
    <FormLayout title="Select Profession">

      {/* Profession Dropdown */}
      <select
        value={profession}
        onChange={(e) => setProfession(e.target.value)}
      >
        <option value="">-- Select Profession --</option>
        <option value="Student">Student</option>
        <option value="Private Employee">Private Employee</option>
        <option value="Government Employee">Government Employee</option>
        <option value="Business Owner">Business Owner</option>
      </select>

      {/* 👇 STUDENT FIELDS */}
      {profession === "Student" && (
        <>
          <input placeholder="College / University Name" />
          <input placeholder="Course / Degree" />
          <input placeholder="Year of Study" />
          <input placeholder="Parent Annual Income" />
        </>
      )}

      {/* 👇 EMPLOYEE FIELDS */}
      {(profession === "Private Employee" ||
        profession === "Government Employee") && (
        <>
          <input placeholder="Company Name" />
          <input placeholder="Job Title" />
          <input placeholder="Monthly Salary" />
        </>
      )}

      {/* 👇 BUSINESS FIELDS */}
      {profession === "Business Owner" && (
        <>
          <input placeholder="Business Name" />
          <input placeholder="Annual Income" />
        </>
      )}

      {/* Buttons */}
      <div className="button-group">
        <button onClick={back}>Back</button>
        <button onClick={() => next({ profession })}>Next</button>
      </div>

    </FormLayout>
  );
}