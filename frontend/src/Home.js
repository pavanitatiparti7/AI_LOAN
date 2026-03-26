import React from "react";

export default function Home({ start }) {
  return (
    <div className="home-wrapper">

      <div className="home-card">

        

        {/* Title */}
        <h1 className="home-heading">
          Smart Loan <span>Approval</span> System
        </h1>

        
        {/* Button */}
        <button className="home-btn" onClick={start}>
          Start Application →
        </button>

      </div>

    </div>
  );
}