import React, { useState } from "react";
import "./styles.css";

import Personal from "./steps/Personal";
import Profession from "./steps/Profession";
import Employment from "./steps/Employment";
import LoanDetails from "./steps/LoanDetails";
import Calculators from "./steps/Calculators";
import Documents from "./steps/Documents";
import LoanResult from "./steps/Loan_Results";

export default function App() {
  const [step, setStep] = useState(1);

  // ✅ Store profession (for skip logic)
  const [profession, setProfession] = useState("");

  // ✅ Store loan-related data (EMI, income, etc.)
  const [loanData, setLoanData] = useState({});

  // ✅ NEXT FUNCTION (with skip + data passing)
  const next = (data) => {
    // store profession
    if (data?.profession) {
      setProfession(data.profession);
    }

    // store loan data
    if (data) {
      setLoanData(prev => ({ ...prev, ...data }));
    }

    // 🚀 Skip Employment if Student
    if (step === 2 && (data?.profession === "Student" || profession === "Student")) {
      setStep(4);
    } else {
      setStep(prev => prev + 1);
    }
  };

  // ✅ BACK FUNCTION (handles student case)
  const back = () => {
    if (step === 4 && profession === "Student") {
      setStep(2); // skip back to Profession
    } else {
      setStep(prev => prev - 1);
    }
  };

  const steps = [
    "Personal",
    "Profession",
    "Employment",
    "Loan",
    "Finance",
    "Docs",
    "Result"
  ];

  return (
    <div className="app-container">

      {/* Stepper */}
      <div className="stepper">
        {steps.map((label, index) => (
          <div
            key={index}
            className={`step ${step === index + 1 ? "active" : ""}`}
          >
            <div className="step-circle">{index + 1}</div>
            <span>{label}</span>
          </div>
        ))}
      </div>

      {/* Steps */}
      {step === 1 && <Personal next={next} />}
      {step === 2 && <Profession next={next} back={back} />}
      {step === 3 && <Employment next={next} back={back} />}
      {step === 4 && <LoanDetails next={next} back={back} profession={profession} />}
      {step === 5 && <Calculators next={next} back={back} />}
      {step === 6 && <Documents next={next} back={back} />}
      {step === 7 && <LoanResult loanData={loanData} />}

    </div>
  );
}