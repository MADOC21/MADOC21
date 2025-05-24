import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid'; // For generating unique IDs
import { calcularTotalesPrestamo } from '../utils/loanUtils.js'; // Import the utility function

const LoanContext = createContext();
const LOCAL_STORAGE_KEY = 'prestamos_v2_react';

const sampleInitialLoans = [
  {
    id: uuidv4(),
    nombreDeudor: 'Elena Vasquez (Sample)',
    cantidadPrestada: 1500,
    moneda: 'USD',
    tasaInteres: 8,
    fechaPrestamo: '2023-09-15T10:00:00',
    plazoPagar: '2024-09-15T10:00:00',
    interesCalculado: 120,
    montoTotalConInteres: 1620,
    pagos: [],
    totalPagado: 0, // Initialize derived fields
    saldoPendiente: 1620,
    estado: 'Pendiente'
  },
  {
    id: uuidv4(),
    nombreDeudor: 'Carlos Reyes (Sample)',
    cantidadPrestada: 200000,
    moneda: 'CRC',
    tasaInteres: 10,
    fechaPrestamo: '2023-11-01T12:00:00',
    plazoPagar: '2025-11-01T12:00:00',
    interesCalculado: 40000,
    montoTotalConInteres: 240000,
    pagos: [
      { fecha: '2023-12-01T12:00:00', monto: 10000, metodoPago: 'transferencia' }
    ],
    totalPagado: 10000, // Initialize derived fields
    saldoPendiente: 230000,
    estado: 'Pendiente'
  }
];

const LoanProvider = ({ children }) => {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    try {
      const storedLoans = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedLoans) {
        setLoans(JSON.parse(storedLoans));
      } else {
        setLoans(sampleInitialLoans.map(loan => { // Ensure sample data also has derived fields
            const totals = calcularTotalesPrestamo(loan);
            return { ...loan, ...totals };
        }));
      }
    } catch (error) {
      console.error("Error loading loans from localStorage:", error);
      setLoans(sampleInitialLoans.map(loan => {
        const totals = calcularTotalesPrestamo(loan);
        return { ...loan, ...totals };
      }));
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(loans));
    } catch (error) {
      console.error("Error saving loans to localStorage:", error);
    }
  }, [loans]);

  const addLoan = (newLoanData) => {
    const totals = calcularTotalesPrestamo(newLoanData); // Calculate totals for the new loan
    const loanWithDetails = { 
      ...newLoanData, 
      id: newLoanData.id || uuidv4(), // Use provided ID or generate new
      pagos: newLoanData.pagos || [],
      ...totals // Add totalPagado, saldoPendiente, estado
    };
    setLoans(prevLoans => [...prevLoans, loanWithDetails]);
  };

  const updateLoanPayment = (loanId, paymentDetails) => {
    setLoans(prevLoans =>
      prevLoans.map(loan => {
        if (loan.id === loanId) {
          const updatedPagos = [...(loan.pagos || []), paymentDetails];
          // Recalculate totals using the loan with updated pagos
          const newTotals = calcularTotalesPrestamo({ ...loan, pagos: updatedPagos });
          return {
            ...loan,
            pagos: updatedPagos,
            totalPagado: newTotals.totalPagado,
            saldoPendiente: newTotals.saldoPendiente,
            estado: newTotals.estado,
          };
        }
        return loan;
      })
    );
  };

  const deleteLoanById = (loanId) => {
    setLoans(prevLoans => prevLoans.filter(loan => loan.id !== loanId));
  };

  // Temporary bridge for js/app.js to interact with context
  useEffect(() => {
    window.addLoanToContext = addLoan;
    window.updateLoanPaymentInContext = updateLoanPayment;
    window.deleteLoanFromContext = deleteLoanById;

    // Cleanup on component unmount
    return () => {
      delete window.addLoanToContext;
      delete window.updateLoanPaymentInContext;
      delete window.deleteLoanFromContext;
    };
  }, [addLoan, updateLoanPayment, deleteLoanById]); // Re-attach if functions change (e.g. due to dependency changes)


  return (
    <LoanContext.Provider value={{ loans, addLoan, updateLoanPayment, deleteLoanById }}>
      {children}
    </LoanContext.Provider>
  );
};

export { LoanContext, LoanProvider };
