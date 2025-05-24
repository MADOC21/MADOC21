import React, { useState } from 'react';

function ConfigurationPanel({ currentUserRole }) {
  // State for form fields (uncontrolled for now, but useState allows future control)
  const [defaultInterestRate, setDefaultInterestRate] = useState(5);
  const [maxInterestRate, setMaxInterestRate] = useState(15);
  const [defaultLoanTerm, setDefaultLoanTerm] = useState(12);
  const [maxLoanTerm, setMaxLoanTerm] = useState(60);
  const [themeAccentColor, setThemeAccentColor] = useState('blue');
  const [enableAdvancedAnimations, setEnableAdvancedAnimations] = useState(false);

  if (currentUserRole !== 'admin') {
    return (
      <div className="app-card configuration-panel-denied">
        <p>Access to configuration panel denied. Administrator privileges required.</p>
        <style jsx>{`
          .app-card { background: #fff; padding: 20px; margin-top: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
          .configuration-panel-denied p { color: #e74c3c; font-weight: bold; text-align: center; }
        `}</style>
      </div>
    );
  }

  const handleSaveSettings = () => {
    console.log('Save Settings clicked. Data:', {
      defaultInterestRate,
      maxInterestRate,
      defaultLoanTerm,
      maxLoanTerm,
      themeAccentColor,
      enableAdvancedAnimations,
    });
    // Actual save logic would go here
  };

  return (
    <div className="app-card configuration-panel">
      <h2><i className="fas fa-cogs"></i> Configuration Panel</h2>

      <section className="config-section">
        <h3>Global Rates</h3>
        <div className="form-group">
          <label htmlFor="defaultInterestRate">Default Interest Rate (%):</label>
          <input
            type="number"
            id="defaultInterestRate"
            value={defaultInterestRate}
            onChange={(e) => setDefaultInterestRate(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="maxInterestRate">Maximum Interest Rate (%):</label>
          <input
            type="number"
            id="maxInterestRate"
            value={maxInterestRate}
            onChange={(e) => setMaxInterestRate(e.target.value)}
          />
        </div>
      </section>

      <section className="config-section">
        <h3>Standard Terms</h3>
        <div className="form-group">
          <label htmlFor="defaultLoanTerm">Default Loan Term (months):</label>
          <input
            type="number"
            id="defaultLoanTerm"
            value={defaultLoanTerm}
            onChange={(e) => setDefaultLoanTerm(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="maxLoanTerm">Maximum Loan Term (months):</label>
          <input
            type="number"
            id="maxLoanTerm"
            value={maxLoanTerm}
            onChange={(e) => setMaxLoanTerm(e.target.value)}
          />
        </div>
      </section>

      <section className="config-section">
        <h3>Visual Options</h3>
        <div className="form-group">
          <label htmlFor="themeAccentColor">Theme Accent Color:</label>
          <select
            id="themeAccentColor"
            value={themeAccentColor}
            onChange={(e) => setThemeAccentColor(e.target.value)}
          >
            <option value="blue">Blue</option>
            <option value="green">Green</option>
            <option value="purple">Purple</option>
          </select>
        </div>
        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            id="enableAdvancedAnimations"
            checked={enableAdvancedAnimations}
            onChange={(e) => setEnableAdvancedAnimations(e.target.checked)}
          />
          <label htmlFor="enableAdvancedAnimations">Enable Advanced Animations</label>
        </div>
      </section>

      <button onClick={handleSaveSettings} className="button primary mt-4">
        Save Settings
      </button>

      <style jsx>{`
        .app-card.configuration-panel {
          background: #fff;
          padding: 20px;
          margin-top: 20px;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        .configuration-panel h2 {
          margin-bottom: 1.5rem;
          font-size: 1.75rem;
          display: flex;
          align-items: center;
          color: #333;
        }
        .configuration-panel h2 i {
          margin-right: 0.75rem;
          color: #555;
        }
        .config-section {
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #eee;
        }
        .config-section:last-of-type {
          border-bottom: none;
          margin-bottom: 1rem;
        }
        .config-section h3 {
          font-size: 1.25rem;
          color: #444;
          margin-bottom: 1rem;
        }
        .form-group {
          margin-bottom: 1rem;
        }
        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: #555;
        }
        .form-group input[type="number"],
        .form-group select {
          width: 100%;
          padding: 0.6rem;
          border: 1px solid #ccc;
          border-radius: 4px;
          box-sizing: border-box; /* Ensures padding doesn't expand width */
        }
        .checkbox-group {
          display: flex;
          align-items: center;
        }
        .checkbox-group input[type="checkbox"] {
          margin-right: 0.5rem;
          width: auto; /* Override default width for checkbox */
        }
        .checkbox-group label {
          margin-bottom: 0; /* Align with checkbox */
          font-weight: normal;
        }
        .button.primary {
          background-color: #28a745; /* Green for save */
          color: white;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 1rem;
        }
        .button.primary:hover {
          background-color: #218838;
        }
        .mt-4 {
          margin-top: 1rem;
        }
      `}</style>
    </div>
  );
}

export default ConfigurationPanel;
