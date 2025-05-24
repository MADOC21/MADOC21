import React, { useContext, useState } from 'react';
import { GastosContext } from '../../contexts/GastosContext';

function GastosTable() {
  const { gastos, deleteGasto } = useContext(GastosContext);
  const [filtroCategoria, setFiltroCategoria] = useState('todos'); // For the filter dropdown

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'USD' }).format(amount); // Assuming USD for expenses
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    // Assuming dateString is already in 'YYYY-MM-DD' format from the form
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  const filteredGastos = filtroCategoria === 'todos'
    ? gastos
    : gastos.filter(gasto => gasto.categoria === filtroCategoria);

  return (
    <div className="app-card" id="historialGastosContainer"> {/* Using a container ID for clarity */}
      <h2><i className="fas fa-receipt"></i> Historial de Gastos</h2>
      
      <div className="flex justify-between items-center mt-4 mb-4">
        <div className="form-group">
          <label htmlFor="filtroCategoriaGastos" className="mr-2">Filtrar por Categoría:</label>
          <select 
            id="filtroCategoriaGastos" 
            value={filtroCategoria} 
            onChange={(e) => setFiltroCategoria(e.target.value)}
            className="form-control inline-block w-auto"
          >
            <option value="todos">Todas</option>
            <option value="oficina">Oficina</option>
            <option value="software">Software/Suscripciones</option>
            <option value="suministros">Suministros</option>
            <option value="marketing">Marketing</option>
            <option value="transporte">Transporte</option>
            <option value="otro">Otro</option>
          </select>
        </div>
        <button 
          id="exportarGastos" 
          className="button secondary"
          onClick={() => console.log('Exportar Gastos clicked (not implemented)')} // Placeholder
        >
          <i className="fas fa-file-export mr-2"></i>Exportar Gastos
        </button>
      </div>

      <div className="overflow-x-auto">
        <table id="tablaGastos" className="min-w-full divide-y">
          <thead>
            <tr>
              <th>Descripción</th>
              <th>Monto</th>
              <th>Categoría</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {(!filteredGastos || filteredGastos.length === 0) ? (
              <tr><td colSpan="5" className="text-center py-4">No hay gastos registrados para esta categoría.</td></tr>
            ) : (
              filteredGastos.map((gasto) => (
                <tr key={gasto.id} className="hover:bg-gray-50">
                  <td>{gasto.descripcion}</td>
                  <td>{formatCurrency(gasto.monto)}</td>
                  <td>{gasto.categoria.charAt(0).toUpperCase() + gasto.categoria.slice(1)}</td>
                  <td>{formatDate(gasto.fecha)}</td>
                  <td className="actions-cell">
                    <button
                      onClick={() => deleteGasto(gasto.id)}
                      className="action-button delete"
                      title="Eliminar Gasto"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <style jsx>{`
        .app-card { background: #fff; padding: 20px; margin-top: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        .app-card h2 { margin-bottom: 1rem; font-size: 1.5rem; display: flex; align-items: center; }
        .app-card h2 i { margin-right: 0.5rem; }
        .flex { display: flex; }
        .justify-between { justify-content: space-between; }
        .items-center { align-items: center; }
        .mt-4 { margin-top: 1rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mr-2 { margin-right: 0.5rem; }
        .form-group label { font-weight: 500; }
        .form-control.inline-block { display: inline-block; }
        .w-auto { width: auto; }
        .form-control, .button.secondary { padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
        .button.secondary { background-color: #6c757d; color: white; cursor: pointer; }
        .button.secondary:hover { background-color: #5a6268; }
        .button.secondary i { margin-right: 0.5rem; }
        .overflow-x-auto { overflow-x: auto; }
        .min-w-full { min-width: 100%; }
        .divide-y > :not([hidden]) ~ :not([hidden]) { border-top-width: 1px; border-color: #e5e7eb; }
        th, td { padding: 0.75rem; text-align: left; white-space: nowrap; }
        th { background-color: #f9fafb; font-weight: 600; }
        .text-center { text-align: center; }
        .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
        .hover\\:bg-gray-50:hover { background-color: #f9fafb; } /* Simple hover effect */
        .actions-cell { text-align: center; } /* Center delete button */
        .action-button.delete {
          background: none;
          border: none;
          color: #e74c3c; /* Red */
          cursor: pointer;
          font-size: 1rem;
        }
        .action-button.delete:hover {
          color: #c0392b; /* Darker red */
        }
      `}</style>
    </div>
  );
}

export default GastosTable;
