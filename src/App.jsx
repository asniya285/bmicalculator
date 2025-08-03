import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import BMICalculator from './components/BMICalculator';

function App() {
  return (
    <div className="App">
      <Navbar />

     <section
  id="home"
  className="hero-section text-white d-flex align-items-center justify-content-center"
  style={{
    height: '100vh',
    background: 'linear-gradient(to right, #667eea, #764ba2)',
  }}
>
  <div className="text-center px-3">
    <h1 className="display-3 fw-bold mb-3">BMI Calculator</h1>
    <p className="lead fs-4">Calculate your BMI and begin your wellness journey</p>
  </div>
</section>


      {/* About Section */}
      <section id="about" className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4 fw-bold text-primary">What is BMI?</h2>
          <p className="text-center lead mb-3">
            Body Mass Index (BMI) is a reliable way to determine whether your body weight is appropriate for your height. It helps identify potential health risks related to being underweight, overweight, or obese.
          </p>
          <p className="text-center text-muted mb-5">
            Formula: <strong>BMI = weight (kg) / height (m²)</strong>
          </p>

          <div className="table-responsive rounded shadow-lg">
            <table className="table table-bordered table-hover text-center">
              <thead
                style={{
                  background: 'linear-gradient(to right, #43cea2, #185a9d)',
                  color: 'white',
                }}
              >
                <tr>
                  <th className="py-3 fs-5">Category</th>
                  <th className="py-3 fs-5">BMI Range</th>
                  <th className="py-3 fs-5">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ backgroundColor: '#e3f2fd' }}>
                  <td className="fw-bold text-info">Underweight</td>
                  <td>&lt; 18.5</td>
                  <td>May indicate nutritional deficiency or health concerns</td>
                </tr>
                <tr style={{ backgroundColor: '#e8f5e9' }}>
                  <td className="fw-bold text-success">Normal weight</td>
                  <td>18.5 – 24.9</td>
                  <td>A healthy and balanced weight range</td>
                </tr>
                <tr style={{ backgroundColor: '#fff3e0' }}>
                  <td className="fw-bold text-warning">Overweight</td>
                  <td>25 – 29.9</td>
                  <td>Above ideal range, may increase health risks</td>
                </tr>
                <tr style={{ backgroundColor: '#ffebee' }}>
                  <td className="fw-bold text-danger">Obese</td>
                  <td>30 or more</td>
                  <td>High risk of chronic diseases, needs attention</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="py-5 bg-white">
        <div className="container d-flex justify-content-center">
          <div className="col-md-8 col-lg-6">
            <BMICalculator />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-white text-center py-3" style={{ backgroundColor: '#212529' }}>
        <p className="mb-0">Made with ❤️ by Us | Stay Healthy, Stay Happy</p>
      </footer>
    </div>
  );
}

export default App;
