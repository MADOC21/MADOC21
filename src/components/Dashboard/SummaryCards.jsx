import React from 'react';

function SummaryCards({ currentUserRole }) { // Added currentUserRole prop
  const isAdmin = currentUserRole === 'admin';

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
      <div className="summary-card total-prestado">
        <div className="title"><i className="fas fa-dollar-sign"></i> Total Prestado</div>
        <div className="value" id="totalPrestadoSummary">$0.00</div>
        <div className="change" id="totalPrestadoChange">↑ 0% vs último mes</div>
      </div>
      <div className="summary-card pendientes">
        <div className="title"><i className="fas fa-hourglass-half"></i> Pendientes</div>
        <div className="value" id="saldoPendienteSummary">$0.00</div>
        <div className="change" id="saldoPendienteChange">↓ 0% vs último mes</div>
      </div>
      <div className="summary-card intereses">
        <div className="title"><i className="fas fa-chart-line"></i> Intereses Potenciales</div>
        <div className="value" id="interesesPotencialesSummary">$0.00</div>
        <div className="change" id="interesesPotencialesChange">↑ 0% vs último mes</div>
      </div>
      )}
      <div className="summary-card pagados">
        <div className="title"><i className="fas fa-check-circle"></i> Pagados</div>
        <div className="value" id="totalPagadoSummary">$0.00</div>
        <div className="change" id="totalPagadoChange">↑ 0% vs último mes</div>
      </div>
    </div>
  );
}

export default SummaryCards;
