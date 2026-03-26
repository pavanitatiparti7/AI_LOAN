import React from "react";
import FormLayout from "../components/FormLayout";
export default function Personal({ next }) {
  return (
    <FormLayout title="Personal Details">
      
      <input type="text" placeholder="Full Name" />
      
      <input type="date" />

      <input type="email" placeholder="Email" />

      <input type="text" placeholder="Phone Number" />

      <input type="text" placeholder="Address" />

      <div className="button-group">
        <button onClick={next}>Next</button>
      </div>

    </FormLayout>
  );
}