export function calcularTotalesPrestamo(prestamo) {
  let totalPagado = 0;

  if (prestamo && Array.isArray(prestamo.pagos)) {
    prestamo.pagos.forEach(pago => {
      if (pago && typeof pago.monto === 'number' && !isNaN(pago.monto)) {
        totalPagado += pago.monto;
      }
    });
  }

  const montoTotalConInteres = prestamo.montoTotalConInteres || prestamo.cantidadPrestada; // Fallback if not pre-calculated
  const saldoPendiente = montoTotalConInteres - totalPagado;

  let estado = 'Pendiente';
  if (saldoPendiente <= 0) {
    estado = 'Pagado';
  } else if (prestamo.plazoPagar && new Date(prestamo.plazoPagar) < new Date()) {
    estado = 'Vencido';
  }

  return {
    totalPagado,
    saldoPendiente,
    estado,
  };
}

export function calcularPagosMensuales(prestamos) {
  const pagosPorMes = {}; // Example: { "2023-01": 1000, "2023-02": 1500 }

  if (prestamos && Array.isArray(prestamos)) {
    prestamos.forEach(prestamo => {
      if (prestamo && Array.isArray(prestamo.pagos)) {
        prestamo.pagos.forEach(pago => {
          if (pago && typeof pago.monto === 'number' && !isNaN(pago.monto) && pago.fecha) {
            const fechaPago = new Date(pago.fecha);
            const mesAnio = `${fechaPago.getFullYear()}-${String(fechaPago.getMonth() + 1).padStart(2, '0')}`;
            pagosPorMes[mesAnio] = (pagosPorMes[mesAnio] || 0) + pago.monto;
          }
        });
      }
    });
  }

  const labels = Object.keys(pagosPorMes).sort();
  const data = labels.map(label => pagosPorMes[label]);

  return { labels, data, pagosPorMes };
}

export function generarExplicacionMensual(pagosPorMes) {
  if (!pagosPorMes || Object.keys(pagosPorMes).length === 0) {
    return '<p>No hay datos de pagos para mostrar.</p>';
  }

  const meses = Object.keys(pagosPorMes).sort((a, b) => new Date(a + '-01') - new Date(b + '-01')); // Sort chronologically
  
  let totalGeneral = 0;
  let explicacionHTML = '<ul>';

  meses.forEach(mesAnio => {
    const monto = pagosPorMes[mesAnio];
    totalGeneral += monto;
    const [anio, mes] = mesAnio.split('-');
    const nombreMes = new Date(anio, parseInt(mes) - 1, 1).toLocaleString('es-ES', { month: 'long' });
    explicacionHTML += `<li>En <strong>${nombreMes} de ${anio}</strong>, se recibieron <strong>${monto.toLocaleString('es-CR', { style: 'currency', currency: 'USD' })}</strong>.</li>`; // Assuming USD for now, adapt if needed
  });

  explicacionHTML += `</ul><p>Total general recibido en los meses listados: <strong>${totalGeneral.toLocaleString('es-CR', { style: 'currency', currency: 'USD' })}</strong>.</p>`;
  
  return explicacionHTML;
}
