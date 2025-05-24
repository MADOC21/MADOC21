import React, { useContext } from 'react';
import { LoanContext } from '../../contexts/LoanContext';
import { calcularTotalesPrestamo } from '../../utils/loanUtils';

function AllLoansHistoryTable() {
  const { loans, deleteLoanById } = useContext(LoanContext); // Added deleteLoanById

  const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('es-CR', { style: 'currency', currency: currency }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

  return (
    <div className="app-card">
      <h2><i className="fas fa-history"></i> Historial de Todos los Préstamos</h2>
      <div className="form-group mt-4">
        <label htmlFor="filtroDeudorHistorial" className="sr-only">Filtrar por Deudor:</label>
        <input type="text" id="filtroDeudorHistorial" placeholder="Filtrar por Deudor..." className="form-control" />
      </div>
      <div className="overflow-x-auto mt-6">
        <table id="tablaHistorialPrestamos" className="min-w-full divide-y">
          <thead>
            <tr>
              <th>ID</th>
              <th>Deudor</th>
              <th>Monto Original</th>
              <th>Interés Total</th> 
              <th>Total Pagado</th>
              <th>Fecha Préstamo</th>
              <th>Plazo</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {(!loans || loans.length === 0) ? (
              <tr><td colSpan="9" className="text-center py-4">No hay préstamos en el historial.</td></tr>
            ) : (
              loans.map((loan) => {
                const { totalPagado, estado } = calcularTotalesPrestamo(loan);
                
                let statusClass = '';
                if (estado === 'Pagado') statusClass = 'status-pagado';
                else if (estado === 'Vencido') statusClass = 'status-vencido';
                else statusClass = 'status-pendiente';

                return (
                  <tr 
                    key={loan.id}
                    className="hover:bg-gray-100 hover:scale-[1.01] transition-all duration-200 ease-out"
                  >
                    <td>{loan.id.slice(0, 8)}...</td>
                    <td>{loan.nombreDeudor}</td>
                    <td>{formatCurrency(loan.cantidadPrestada, loan.moneda)}</td>
                    <td>{formatCurrency(loan.interesCalculado, loan.moneda)}</td>
                    <td>{formatCurrency(totalPagado, loan.moneda)}</td>
                    <td>{formatDate(loan.fechaPrestamo)}</td>
                    <td>{formatDate(loan.plazoPagar)}</td>
                    <td><span className={`status-badge ${statusClass}`}>{estado}</span></td>
                    <td className="actions-cell">
                      <button
                        className="action-button bg-blue-500 hover:bg-blue-600"
                        title="Ver Historial de Pagos"
                        onClick={() => window.verHistorialPagosGlobal(loan.id, loan.nombreDeudor, loan.pagos || [])}
                      >
                        <i className="fas fa-receipt"></i>
                      </button>
                      {/* Assuming "Ver Detalles" might be a future React modal or different flow, keeping original for now if it's not specified to change */}
                      <button
                        className="action-button bg-green-500 hover:bg-green-600"
                        title="Ver Detalles (Legacy)"
                        onClick={() => window.verDetallesPrestamo && window.verDetallesPrestamo(loan.id)} // Kept original, ensure window.verDetallesPrestamo exists
                      >
                        <i className="fas fa-eye"></i>
                      </button>
                      <button
                        className="action-button bg-red-500 hover:bg-red-600"
                        title="Eliminar Préstamo del Historial"
                        onClick={() => deleteLoanById(loan.id)} // Use context's delete function
                      >
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-6 flex justify-end">
        <button id="exportarHistorialPDF" className="button secondary mr-2">
          <i className="fas fa-file-pdf"></i> Exportar a PDF
        </button>
        <button id="exportarHistorialExcel" className="button secondary">
          <i className="fas fa-file-excel"></i> Exportar a Excel
        </button>
      </div>
      {/* Basic styling for the component, assuming similar CSS might be available or added later */}
      <style jsx>{`
        .app-card { background: #fff; padding: 20px; margin-top: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        .app-card h2 { margin-bottom: 1rem; font-size: 1.5rem; display: flex; align-items: center; }
        .app-card h2 i { margin-right: 0.5rem; }
        .form-control { width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; margin-bottom: 1rem;}
        .mt-4 { margin-top: 1rem; }
        .mt-6 { margin-top: 1.5rem; }
        .overflow-x-auto { overflow-x: auto; }
        .min-w-full { min-width: 100%; }
        .divide-y > :not([hidden]) ~ :not([hidden]) { border-top-width: 1px; border-color: #e5e7eb; }
        th, td { padding: 0.75rem; text-align: left; white-space: nowrap; }
        th { background-color: #f9fafb; font-weight: 600; }
        .text-center { text-align: center; }
        .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
        .status-badge { padding: 0.25em 0.5em; border-radius: 0.25rem; font-size: 0.875em; color: white; }
        .status-pendiente { background-color: #ffc107; color: #212529;}
        .status-pagado { background-color: #28a745; }
        .status-vencido { background-color: #dc3545; }
        .actions-cell { display: flex; gap: 0.5rem; }
        .action-button { padding: 0.5rem; border-radius: 0.25rem; color: white; border: none; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;}
        .action-button i { font-size: 0.875rem; }
        .bg-blue-500 { background-color: #0d6efd; } .bg-blue-500:hover { background-color: #0b5ed7; }
        .bg-green-500 { background-color: #198754; } .bg-green-500:hover { background-color: #157347; }
        .bg-red-500 { background-color: #dc3545; } .bg-red-500:hover { background-color: #bb2d3b; }
        .flex { display: flex; }
        .justify-end { justify-content: flex-end; }
        .mr-2 { margin-right: 0.5rem; }
        .button.secondary { background-color: #6c757d; color: white; padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer; display: inline-flex; align-items: center;}
        .button.secondary:hover { background-color: #5a6268; }
        .button.secondary i { margin-right: 0.5rem; }
      `}</style>
    </div>
  );
}

export default AllLoansHistoryTable;
