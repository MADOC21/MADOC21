import React, { useState, useContext } from 'react'; // Added useContext
import { v4 as uuidv4 } from 'uuid'; // Added uuid import
import { LoanContext } from '../../contexts/LoanContext'; // Added LoanContext import

function LoanRegistrationForm({ currentUserRole }) {
  const { addLoan } = useContext(LoanContext); // Use LoanContext
  const [formData, setFormData] = useState({
    nombreDeudor: '',
    cantidadPrestada: '',
    moneda: 'USD', // Default value
    tasaInteres: '',
    fechaPrestamo: '',
    plazoPagar: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nombreDeudor) newErrors.nombreDeudor = 'El nombre del deudor es obligatorio.';
    if (!formData.cantidadPrestada) {
      newErrors.cantidadPrestada = 'La cantidad prestada es obligatoria.';
    } else if (isNaN(Number(formData.cantidadPrestada))) {
      newErrors.cantidadPrestada = 'La cantidad debe ser un número.';
    }
    if (formData.tasaInteres && isNaN(Number(formData.tasaInteres))) { // Tasa de interés es opcional, pero si se pone, debe ser número
      newErrors.tasaInteres = 'La tasa de interés debe ser un número.';
    }
    if (!formData.fechaPrestamo) newErrors.fechaPrestamo = 'La fecha de préstamo es obligatoria.';
    if (!formData.plazoPagar) newErrors.plazoPagar = 'La fecha de vencimiento es obligatoria.';
    
    // Basic date validation: plazoPagar should not be before fechaPrestamo
    if (formData.fechaPrestamo && formData.plazoPagar) {
      const fechaPrestamoDate = new Date(formData.fechaPrestamo);
      const plazoPagarDate = new Date(formData.plazoPagar);
      if (plazoPagarDate < fechaPrestamoDate) {
        newErrors.plazoPagar = 'La fecha de vencimiento no puede ser anterior a la fecha del préstamo.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Simplified interest calculation for now
      const cantidad = parseFloat(formData.cantidadPrestada);
      const tasa = parseFloat(formData.tasaInteres) / 100; // Annual rate
      // For simplicity, let's assume the term is 1 year if not complexly calculated
      // A proper calculation would need to parse fechaPrestamo and plazoPagar to get term duration
      const interesCalculado = cantidad * tasa; // Simplified: annual interest, not term-specific yet
      const montoTotalConInteres = cantidad + interesCalculado;

      const newLoan = {
        id: uuidv4(),
        nombreDeudor: formData.nombreDeudor,
        cantidadPrestada: cantidad,
        moneda: formData.moneda,
        tasaInteres: parseFloat(formData.tasaInteres),
        fechaPrestamo: formData.fechaPrestamo,
        plazoPagar: formData.plazoPagar,
        interesCalculado: interesCalculado, // Store calculated interest
        montoTotalConInteres: montoTotalConInteres, // Store total with interest
        pagos: [], // Initialize with empty payments array
        // estado will be derived by calcularTotalesPrestamo
      };
      addLoan(newLoan);
      console.log('Form data submitted to context:', newLoan);
      setErrors({});
      // Reset form after successful submission
      setFormData({
        nombreDeudor: '',
        cantidadPrestada: '',
        moneda: 'USD',
        tasaInteres: '',
        fechaPrestamo: '',
        plazoPagar: '',
      });
    } else {
      console.log('Validation failed:', errors);
    }
  };

  // Role-based rendering
  if (currentUserRole === 'supervisor') {
    return (
      <div className="app-card">
        <h2><i className="fas fa-hand-holding-usd"></i> Nuevo Préstamo</h2>
        <p>El registro de préstamos no está disponible para supervisores.</p>
        <style jsx>{`
          .app-card { background: #fff; padding: 20px; margin-top: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
          .app-card h2 { margin-bottom: 1rem; font-size: 1.5rem; display: flex; align-items: center; }
          .app-card h2 i { margin-right: 0.5rem; }
          p { color: #555; font-style: italic; }
        `}</style>
      </div>
    );
  }

  // Render form for 'admin' or 'agent'
  return (
    <div className="app-card"> {/* Replicating the outer div structure */}
      <h2><i className="fas fa-hand-holding-usd"></i> Nuevo Préstamo</h2>
      <form id="formNuevoPrestamo" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="nombreDeudor">Nombre del Deudor:</label>
          <input
            type="text"
            id="nombreDeudor"
            value={formData.nombreDeudor}
            onChange={handleChange}
            className={errors.nombreDeudor ? 'error-input' : ''}
          />
          {errors.nombreDeudor && <p className="error-message">{errors.nombreDeudor}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="cantidadPrestada">Cantidad Prestada:</label>
          <input
            type="text" // Using text to allow easier handling of isNaN, but could be type="number"
            id="cantidadPrestada"
            value={formData.cantidadPrestada}
            onChange={handleChange}
            className={errors.cantidadPrestada ? 'error-input' : ''}
          />
          {errors.cantidadPrestada && <p className="error-message">{errors.cantidadPrestada}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="moneda">Moneda:</label>
          <select id="moneda" value={formData.moneda} onChange={handleChange}>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="CRC">CRC</option>
            {/* Add other currencies as needed */}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="tasaInteres">Tasa de Interés (% Anual):</label>
          <input
            type="text" // Using text for similar reasons as cantidadPrestada
            id="tasaInteres"
            value={formData.tasaInteres}
            onChange={handleChange}
            className={errors.tasaInteres ? 'error-input' : ''}
          />
          {errors.tasaInteres && <p className="error-message">{errors.tasaInteres}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="fechaPrestamo">Fecha y Hora de Préstamo:</label>
          <input
            type="datetime-local"
            id="fechaPrestamo"
            value={formData.fechaPrestamo}
            onChange={handleChange}
            className={errors.fechaPrestamo ? 'error-input' : ''}
          />
          {errors.fechaPrestamo && <p className="error-message">{errors.fechaPrestamo}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="plazoPagar">Fecha de Vencimiento:</label>
          <input
            type="datetime-local"
            id="plazoPagar"
            value={formData.plazoPagar}
            onChange={handleChange}
            className={errors.plazoPagar ? 'error-input' : ''}
          />
          {errors.plazoPagar && <p className="error-message">{errors.plazoPagar}</p>}
        </div>

        <button type="submit" className="button primary">Registrar Préstamo</button>
      </form>
      {/* Basic styling for errors, assuming similar CSS might be available or added later */}
      <style jsx>{`
        .error-input {
          border-color: red;
        }
        .error-message {
          color: red;
          font-size: 0.8em;
          margin-top: 0.25em;
        }
        .form-group {
          margin-bottom: 1rem;
        }
        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
        }
        .form-group input, .form-group select {
          width: 100%;
          padding: 0.5rem;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
        .button.primary {
          background-color: #007bff;
          color: white;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        .button.primary:hover {
          background-color: #0056b3;
        }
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
        }
      `}</style>
    </div>
  );
}

export default LoanRegistrationForm;
