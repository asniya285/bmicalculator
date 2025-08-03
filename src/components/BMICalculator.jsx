import React, { useState } from 'react';
import BMIResult from './BMIResult';

function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

 const calculateBMI = () => {
  if (!weight || !height || weight <= 0 || height <= 0) {
    alert("Please enter valid weight and height values.");
    return;
  }

  const h = height / 100;
  const bmiValue = (weight / (h * h)).toFixed(2);
  setBmi(bmiValue);

  if (bmiValue < 18.5) setCategory('Underweight');
  else if (bmiValue >= 18.5 && bmiValue < 25) setCategory('Normal weight');
  else if (bmiValue >= 25 && bmiValue < 30) setCategory('Overweight');
  else setCategory('Obese');
};


  const resetForm = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
    setCategory('');
  };

  return (
    <div className="container">
      <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: '500px', borderRadius: '20px' }}>
        <h3 className="text-center mb-4 text-primary">⚖️ BMI Calculator</h3>

        <div className="mb-3">
          <label className="form-label">Weight (kg)</label>
          <input
            type="number"
            className="form-control"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="e.g. 65"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Height (cm)</label>
          <input
            type="number"
            className="form-control"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="e.g. 170"
          />
        </div>

        <div className="d-flex justify-content-between">
          <button className="btn btn-gradient" onClick={calculateBMI}>Calculate</button>
<button className="btn btn-reset" onClick={resetForm}>Reset</button>
        </div>

        {bmi && <BMIResult bmi={bmi} category={category} />}
      </div>
    </div>
  );
}

export default BMICalculator;
