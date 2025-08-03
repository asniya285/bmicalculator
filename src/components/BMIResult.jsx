import React from 'react';

function BMIResult({ bmi, category }) {
  const getBadgeClass = () => {
    if (bmi < 18.5) return 'bg-warning text-dark';
    if (bmi < 24.9) return 'bg-success';
    if (bmi < 29.9) return 'bg-info text-dark';
    return 'bg-danger';
  };

  return (
    <div className="mt-4 text-center">
      <h5>Your BMI: <span className="fw-bold text-primary">{bmi}</span></h5>
      <span className={`badge rounded-pill px-3 py-2 ${getBadgeClass()}`}>
        {category}
      </span>
    </div>
  );
}

export default BMIResult;
