import React, { useEffect, useRef, useState, useContext } from 'react'; // Added useContext
import Chart from 'chart.js/auto';
import { LoanContext } from '../../contexts/LoanContext'; // Added LoanContext
import { calcularPagosMensuales, generarExplicacionMensual } from '../../utils/loanUtils';

function MonthlyPaymentsChart() { // Removed loans prop
  const { loans } = useContext(LoanContext); // Use loans from context
  const canvasRef = useRef(null);
  const chartInstanceRef = useRef(null);
  const [explanation, setExplanation] = useState('');

  useEffect(() => {
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const { labels, data, pagosPorMes } = calcularPagosMensuales(loans || []); // Ensure loans is an array

    if (canvasRef.current && data.length > 0) { // Only render if there's data
      const ctx = canvasRef.current.getContext('2d');
      chartInstanceRef.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Total Pagos Recibidos',
            data: data,
            backgroundColor: 'rgba(54, 162, 235, 0.6)', // Example styling
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: function(value) {
                  return '$' + value.toLocaleString('es-CR'); // Format ticks as currency
                }
              }
            },
            x: {
                title: {
                    display: true,
                    text: 'Mes'
                }
            }
          },
          plugins: {
            tooltip: {
              callbacks: {
                label: function(context) {
                  let label = context.dataset.label || '';
                  if (label) {
                    label += ': ';
                  }
                  if (context.parsed.y !== null) {
                    label += new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'USD' }).format(context.parsed.y); // Assuming USD for tooltip
                  }
                  return label;
                }
              }
            }
          }
        }
      });
    } else if (canvasRef.current) { // Clear canvas if no data
        const ctx = canvasRef.current.getContext('2d');
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }


    const explainerText = generarExplicacionMensual(pagosPorMes);
    setExplanation(explainerText);

    // Cleanup function
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null; // Ensure it's cleaned up
      }
    };
  }, [loans]); // Dependency array

  return (
    <div className="app-card"> {/* Retaining class from original static structure for consistency */}
      <h2><i className="fas fa-chart-bar"></i> Resumen Mensual de Pagos Recibidos</h2>
      <div className="mt-6" style={{ height: '400px' }}> {/* Added height to container for chart */}
        <canvas ref={canvasRef} id="monthlyPaymentsChart"></canvas>
      </div>
      <div 
        className="chart-explanation mt-4"  // Added mt-4 for spacing
        id="monthlyExplanation" 
        dangerouslySetInnerHTML={{ __html: explanation }}
      ></div>
       {/* Basic styling for the component, assuming similar CSS might be available or added later */}
       <style jsx>{`
        .app-card { background: #fff; padding: 20px; margin-top: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        .app-card h2 { margin-bottom: 1rem; font-size: 1.5rem; display: flex; align-items: center; }
        .app-card h2 i { margin-right: 0.5rem; }
        .mt-6 { margin-top: 1.5rem; }
        .mt-4 { margin-top: 1rem; }
        .chart-explanation ul { list-style-position: inside; padding-left: 0; }
        .chart-explanation li { margin-bottom: 0.5rem; }
      `}</style>
    </div>
  );
}

export default MonthlyPaymentsChart;
