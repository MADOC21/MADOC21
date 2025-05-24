// js/app.js (new minimal version for modal control)
console.log("Minimal js/app.js for modal control loaded.");

window.prestamoIdActualParaPagoGlobal = null;

window.abrirModalPagoGlobal = (loanId, deudorNombre, saldoPendiente) => {
  const modal = document.getElementById('modalRegistrarPago');
  if (!modal) return;
  document.getElementById('pagoPrestamoId').textContent = loanId ? loanId.slice(0, 8) : 'N/A';
  document.getElementById('pagoDeudorNombre').textContent = deudorNombre || 'N/A';
  const saldoElem = document.getElementById('pagoSaldoPendiente');
  if (saldoElem) saldoElem.textContent = saldoPendiente ? parseFloat(saldoPendiente).toFixed(2) : '0.00';
  
  const montoPagadoInput = document.getElementById('montoPagado');
  if (montoPagadoInput) {
    montoPagadoInput.value = '';
    montoPagadoInput.max = saldoPendiente ? parseFloat(saldoPendiente).toFixed(2) : '0';
  }
  const fechaPagoInput = document.getElementById('fechaPago');
  if(fechaPagoInput) {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    fechaPagoInput.value = new Date(now.getTime() - (offset*60*1000)).toISOString().slice(0,16);
  }

  window.prestamoIdActualParaPagoGlobal = loanId;
  modal.classList.remove('hidden');
};

window.cerrarModalPagoGlobal = () => {
  const modal = document.getElementById('modalRegistrarPago');
  if (modal) modal.classList.add('hidden');
};

window.verHistorialPagosGlobal = (loanId, deudorNombre, pagosArray) => {
  const modal = document.getElementById('modalHistorialPagos');
  if (!modal) return;
  document.getElementById('historialPagoPrestamoId').textContent = loanId ? loanId.slice(0, 8) : 'N/A';
  document.getElementById('historialPagoDeudorNombre').textContent = deudorNombre || 'N/A';
  
  const tablaPagosBody = modal.querySelector('#tablaPagosPrestamo tbody');
  if (tablaPagosBody) {
    if (!pagosArray || pagosArray.length === 0) {
      tablaPagosBody.innerHTML = '<tr><td colspan="2" class="px-4 py-3 text-center text-gray-500">No hay pagos registrados.</td></tr>';
    } else {
      tablaPagosBody.innerHTML = pagosArray.sort((a,b) => new Date(b.fecha) - new Date(a.fecha)).map(pago => 
        `<tr>
          <td class="px-4 py-2 whitespace-nowrap text-sm text-gray-700">${new Date(pago.fecha).toLocaleString('es-ES', {dateStyle: 'medium', timeStyle: 'short'})}</td>
          <td class="px-4 py-2 whitespace-nowrap text-sm font-semibold text-gray-800">$${parseFloat(pago.monto).toFixed(2)}</td>
        </tr>`
      ).join('');
    }
  }
  modal.classList.remove('hidden');
};

window.cerrarModalHistorialPagosGlobal = () => {
  const modal = document.getElementById('modalHistorialPagos');
  if (modal) modal.classList.add('hidden');
};

// Event listener for the payment form submission (assuming formRegistrarPago is in index.html)
const formRegistrarPago = document.getElementById('formRegistrarPago');
if (formRegistrarPago) {
  formRegistrarPago.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log('Static form submission intercepted.');
    const fechaPagoInput = document.getElementById('fechaPago');
    const montoPagadoInput = document.getElementById('montoPagado');

    if (!fechaPagoInput || !montoPagadoInput) {
        console.error('Payment form inputs not found');
        return;
    }
    const fechaPago = fechaPagoInput.value;
    const montoPagado = parseFloat(montoPagadoInput.value);

    if (window.prestamoIdActualParaPagoGlobal && fechaPago && montoPagado > 0) {
      if (window.updateLoanPaymentInContext) {
        window.updateLoanPaymentInContext(window.prestamoIdActualParaPagoGlobal, { fecha: fechaPago, monto: montoPagado });
        window.cerrarModalPagoGlobal();
        // Optionally show a success message via a global function if your messageBox is static
        // window.showMessageGlobal('Pago registrado exitosamente via js/app.js.', 'success');
      } else {
        console.error('updateLoanPaymentInContext is not available on window.');
      }
    } else {
      console.error('Payment details are missing or invalid.');
      // Optionally show an error message
      // window.showMessageGlobal('Error: Detalles de pago faltantes o inválidos.', 'error');
    }
  });
} else {
    console.warn('formRegistrarPago not found. Submission handler not attached.');
}

// Add listeners for modal close buttons if they are static in index.html
// Example: document.querySelector('#modalRegistrarPago .close-button-class').onclick = window.cerrarModalPagoGlobal;
// This part depends on the exact HTML of your modals. The worker should inspect index.html for these.
// For now, the above global functions can be called by React. The form submission is key.
