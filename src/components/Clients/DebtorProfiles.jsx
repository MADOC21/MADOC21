import React, { useContext } from 'react'; // Added useContext
import { LoanContext } from '../../contexts/LoanContext'; // Added LoanContext
import { getInitials, getAvatarColor } from '../../utils/stringUtils';

function DebtorProfiles() { // Removed debtors prop
  const { loans } = useContext(LoanContext); // Use loans from context

  // Derive debtor names from loans, ensuring uniqueness and handling cases where loans might be empty
  const debtorNames = loans && loans.length > 0 
    ? [...new Set(loans.map(loan => loan.nombreDeudor).filter(Boolean))] // filter(Boolean) to remove any undefined/null names
    : [];

  return (
    <div className="app-card" id="debtorProfilesSection">
      <h2><i className="fas fa-users"></i> Perfiles de Deudores</h2>
      <div id="debtorList" className="mt-6">
        {(!debtorNames || debtorNames.length === 0) ? (
          <p className="text-center text-gray-500">No hay deudores registrados aún.</p>
        ) : (
          debtorNames.map((name, index) => (
            <div className="debtor-profile-item" key={index}> {/* Using index as key for simplicity, consider stable ID if names can change/reorder */}
              <div
                className="avatar"
                style={{ backgroundColor: getAvatarColor(name) }}
              >
                {getInitials(name)}
              </div>
              <div className="debtor-name">{name}</div>
              <button className="delete-debtor-btn" title="Eliminar Deudor y todos sus préstamos">
                <i className="fas fa-times-circle"></i>
              </button>
            </div>
          ))
        )}
      </div>
      {/* Basic styling for the component, assuming similar CSS might be available or added later */}
      <style jsx>{`
        .app-card { /* Basic card styling to match original */
            background: #fff;
            padding: 20px;
            margin-top: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        .app-card h2 {
            margin-bottom: 1rem;
            font-size: 1.5rem;
            display: flex;
            align-items: center;
        }
        .app-card h2 i {
            margin-right: 0.5rem;
        }
        .mt-6 {
            margin-top: 1.5rem; /* 24px if 1rem = 16px */
        }
        .text-center {
            text-align: center;
        }
        .text-gray-500 {
            color: #6B7280; /* Example gray color */
        }
        .debtor-profile-item {
            display: flex;
            align-items: center;
            padding: 0.75rem 0;
            border-bottom: 1px solid #eee;
        }
        .debtor-profile-item:last-child {
            border-bottom: none;
        }
        .avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 1rem;
            margin-right: 1rem;
        }
        .debtor-name {
            flex-grow: 1;
            font-size: 1rem;
        }
        .delete-debtor-btn {
            background: none;
            border: none;
            color: #EF4444; /* Example red color */
            cursor: pointer;
            font-size: 1.25rem;
        }
        .delete-debtor-btn:hover {
            color: #DC2626; /* Darker red on hover */
        }
      `}</style>
    </div>
  );
}

export default DebtorProfiles;
