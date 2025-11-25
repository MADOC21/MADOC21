import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client'; // React import is above
import './index.css';
import SummaryCards from './components/Dashboard/SummaryCards';
import MonthlyPaymentsChart from './components/Dashboard/MonthlyPaymentsChart';
import LoanRegistrationForm from './components/Loans/LoanRegistrationForm';
import DebtorProfiles from './components/Clients/DebtorProfiles';
import ActiveLoansTable from './components/Loans/ActiveLoansTable';
import AllLoansHistoryTable from './components/Loans/AllLoansHistoryTable';
import NotificationBell from './components/Notifications/NotificationBell';
import NotificationCenter from './components/Notifications/NotificationCenter';
import ConfigurationPanel from './components/Configuration/ConfigurationPanel';
import StudyPractice from './components/Study/StudyPractice';
import { LoanProvider } from './contexts/LoanContext';
import { GastosProvider } from './contexts/GastosContext';
import FormNuevoGasto from './components/Expenses/FormNuevoGasto'; // Added
import GastosTable from './components/Expenses/GastosTable'; // Added

const initialNotifications = [
  { id: 1, type: 'success', title: 'Pago Registrado', message: 'El pago de $100 de Juan Perez ha sido registrado con éxito.', timestamp: new Date().toISOString(), read: false },
  { id: 2, type: 'warning', title: 'Préstamo Vencido', message: 'El préstamo de Maria Garcia ha vencido. Contactar deudor.', timestamp: new Date(Date.now() - 86400000).toISOString(), read: true },
  { id: 3, type: 'info', title: 'Nuevo Préstamo Creado', message: 'Se ha creado un nuevo préstamo para Carlos Reyes por $500.', timestamp: new Date(Date.now() - 172800000).toISOString(), read: false },
];

function App() {
  const sampleDebtors = ['Elena Vasquez', 'Carlos Reyes', 'Sofia Castillo', 'Juan Rodriguez P.', 'Ana Maria Lopez Fernandez']; 
  
  const [notificationsData, setNotificationsData] = useState(initialNotifications);
  const [isNotificationCenterVisible, setNotificationCenterVisible] = useState(false);
  const [currentUserRole, setCurrentUserRole] = useState('admin');
  const [isConfigPanelVisible, setConfigPanelVisible] = useState(false);

  // State to toggle between Dashboard and Study Practice
  const [view, setView] = useState('dashboard'); // 'dashboard' or 'study'

  const unreadCount = notificationsData.filter(n => !n.read).length;

  const handleToggleNotificationCenter = () => {
    setNotificationCenterVisible(!isNotificationCenterVisible);
  };

  const handleMarkAsRead = (id) => {
    setNotificationsData(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleMarkAllAsRead = () => {
    setNotificationsData(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id) => {
    setNotificationsData(prev => prev.filter(n => n.id !== id));
  };

  const handleOpenPreferences = () => {
    console.log('Open preferences clicked');
  };

  const toggleConfigPanel = () => {
    setConfigPanelVisible(!isConfigPanelVisible);
  };
  
  const roleSwitcherStyles = {
    padding: '10px',
    margin: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    backgroundColor: '#f9f9f9',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const buttonStyles = {
    margin: '0 5px',
    padding: '5px 10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    cursor: 'pointer',
  };

  const viewButtonStyles = {
    ...buttonStyles,
    backgroundColor: '#3b82f6',
    color: 'white',
    fontWeight: 'bold',
    border: 'none'
  };

  return (
    <>
      <div style={roleSwitcherStyles}>
        <div>
          <strong>Current Role: {currentUserRole}</strong>
          <button style={buttonStyles} onClick={() => setCurrentUserRole('admin')}>Set Admin</button>
          <button style={buttonStyles} onClick={() => setCurrentUserRole('agent')}>Set Agent</button>
          <button style={buttonStyles} onClick={() => setCurrentUserRole('supervisor')}>Set Supervisor</button>
          {currentUserRole === 'admin' && (
            <button style={buttonStyles} onClick={toggleConfigPanel}>
              {isConfigPanelVisible ? 'Close Config' : 'Open Config Panel'}
            </button>
          )}
        </div>

        <div>
           <button
             style={view === 'dashboard' ? { ...viewButtonStyles, opacity: 0.5 } : viewButtonStyles}
             onClick={() => setView('dashboard')}
           >
             📊 Dashboard
           </button>
           <button
             style={view === 'study' ? { ...viewButtonStyles, opacity: 0.5 } : viewButtonStyles}
             onClick={() => setView('study')}
           >
             🎓 Practicar Estudio
           </button>
        </div>
      </div>
      
      {isConfigPanelVisible && <ConfigurationPanel currentUserRole={currentUserRole} />}

      <div style={{ position: 'fixed', top: '10px', right: '20px', zIndex: 1001 }}>
        <NotificationBell onClick={handleToggleNotificationCenter} unreadCount={unreadCount} />
      </div>
      <NotificationCenter
        isVisible={isNotificationCenterVisible}
        notifications={notificationsData}
        onClose={handleToggleNotificationCenter}
        onMarkAllAsRead={handleMarkAllAsRead}
        onOpenPreferences={handleOpenPreferences}
        onMarkAsRead={handleMarkAsRead}
        onDeleteNotification={handleDeleteNotification}
      />

      {view === 'dashboard' ? (
        <>
          <SummaryCards currentUserRole={currentUserRole} />
          <MonthlyPaymentsChart />
          <LoanRegistrationForm currentUserRole={currentUserRole} />
          <DebtorProfiles debtors={sampleDebtors} />
          <ActiveLoansTable />
          <AllLoansHistoryTable />

          {/* Expense Section */}
          <div className="expense-section-container mt-8 p-4 border-t border-gray-200">
            <h2 className="text-2xl font-semibold mb-4">Gestión de Gastos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormNuevoGasto />
              <GastosTable />
            </div>
          </div>
        </>
      ) : (
        <StudyPractice />
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GastosProvider>
      <LoanProvider>
        <App />
      </LoanProvider>
    </GastosProvider>
  </React.StrictMode>
);
