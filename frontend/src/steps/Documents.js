import React, { useState } from "react";
import FormLayout from "../components/FormLayout";

export default function Documents({ back, next }) {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = () => {
    if (!file) {
      alert("Please upload a document");
      return;
    }

    alert("Document uploaded successfully!");
    next(); // go to result page
  };

  return (
    <FormLayout title="Upload Documents">

      {/* File Upload */}
      <input type="file" onChange={handleFileChange} />

      {/* Show selected file */}
      {file && (
        <p style={{ marginTop: "10px", fontSize: "14px" }}>
          Selected: {file.name}
        </p>
      )}

      {/* Buttons */}
      <div className="button-group">
        <button onClick={back}>Back</button>
        <button onClick={handleSubmit}>Submit</button>
      </div>

    </FormLayout>
  );
}