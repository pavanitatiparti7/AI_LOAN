import React from "react";

export default function FormLayout({ title, children }) {
  return (
    <div className="form-card">
      <h2 className="form-title">{title}</h2>
      {children}
    </div>
  );
}