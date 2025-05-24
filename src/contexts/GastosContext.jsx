import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const GastosContext = createContext();
const LOCAL_STORAGE_KEY = 'gastos_v1_react';

// Sample initial data (can be used if localStorage is empty)
const sampleInitialGastos = [
  { id: uuidv4(), descripcion: 'Alquiler Oficina', monto: 750, categoria: 'oficina', fecha: new Date(Date.now() - 86400000 * 15).toISOString().split('T')[0] }, // 15 days ago
  { id: uuidv4(), descripcion: 'Software Suscripción', monto: 45, categoria: 'software', fecha: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0] }, // 5 days ago
  { id: uuidv4(), descripcion: 'Café para Clientes', monto: 20, categoria: 'suministros', fecha: new Date().toISOString().split('T')[0] },
];

const GastosProvider = ({ children }) => {
  const [gastos, setGastos] = useState([]);

  // Load gastos from localStorage on mount
  useEffect(() => {
    try {
      const storedGastos = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedGastos) {
        setGastos(JSON.parse(storedGastos));
      } else {
        setGastos(sampleInitialGastos);
      }
    } catch (error) {
      console.error("Error loading gastos from localStorage:", error);
      setGastos(sampleInitialGastos);
    }
  }, []);

  // Save gastos to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(gastos));
    } catch (error) {
      console.error("Error saving gastos to localStorage:", error);
    }
  }, [gastos]);

  const addGasto = (newGastoData) => {
    const gastoWithId = { 
      ...newGastoData, 
      id: uuidv4(),
    };
    setGastos(prevGastos => [gastoWithId, ...prevGastos].sort((a, b) => new Date(b.fecha) - new Date(a.fecha))); // Keep sorted by date desc
  };

  const deleteGasto = (gastoId) => {
    setGastos(prevGastos => prevGastos.filter(gasto => gasto.id !== gastoId));
  };

  return (
    <GastosContext.Provider value={{ gastos, addGasto, deleteGasto }}>
      {children}
    </GastosContext.Provider>
  );
};

export { GastosContext, GastosProvider };
