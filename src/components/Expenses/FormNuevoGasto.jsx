import React, { useState, useContext } from 'react';
import { GastosContext } from '../../contexts/GastosContext';

function FormNuevoGasto() {
  const { addGasto } = useContext(GastosContext);

  const [descripcion, setDescripcion] = useState('');
  const [monto, setMonto] = useState('');
  const [categoria, setCategoria] = useState('oficina'); // Default category
  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0]); // Default to today
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!descripcion.trim()) newErrors.descripcion = 'La descripción es obligatoria.';
    if (!monto) {
      newErrors.monto = 'El monto es obligatorio.';
    } else if (isNaN(Number(monto)) || Number(monto) <= 0) {
      newErrors.monto = 'El monto debe ser un número positivo.';
    }
    if (!fecha) newErrors.fecha = 'La fecha es obligatoria.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      addGasto({
        descripcion,
        monto: parseFloat(monto),
        categoria,
        fecha,
      });
      // Reset form
      setDescripcion('');
      setMonto('');
      setCategoria('oficina');
      setFecha(new Date().toISOString().split('T')[0]);
      setErrors({});
      console.log('Gasto agregado');
    } else {
      console.log('Validación fallida para gasto');
    }
  };

  return (
    <div className="app-card" id="formNuevoGastoContainer"> {/* Using a container ID for clarity */}
      <h2><i className="fas fa-file-invoice-dollar"></i> Registrar Nuevo Gasto</h2>
      <form id="formNuevoGasto" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="gastoDescripcion">Descripción:</label>
          <input
            type="text"
            id="gastoDescripcion"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className={errors.descripcion ? 'error-input' : ''}
          />
          {errors.descripcion && <p className="error-message">{errors.descripcion}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="gastoMonto">Monto (USD):</label>
          <input
            type="number"
            id="gastoMonto"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            className={errors.monto ? 'error-input' : ''}
            step="0.01"
          />
          {errors.monto && <p className="error-message">{errors.monto}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="gastoCategoria">Categoría:</label>
          <select
            id="gastoCategoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="oficina">Oficina</option>
            <option value="software">Software/Suscripciones</option>
            <option value="suministros">Suministros</option>
            <option value="marketing">Marketing</option>
            <option value="transporte">Transporte</option>
            <option value="otro">Otro</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="gastoFecha">Fecha:</label>
          <input
            type="date"
            id="gastoFecha"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className={errors.fecha ? 'error-input' : ''}
          />
          {errors.fecha && <p className="error-message">{errors.fecha}</p>}
        </div>

        <button type="submit" className="button primary">Agregar Gasto</button>
      </form>
      <style jsx>{`
        .app-card { background: #fff; padding: 20px; margin-top: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        .app-card h2 { margin-bottom: 1rem; font-size: 1.5rem; display: flex; align-items: center;}
        .app-card h2 i { margin-right: 0.5rem; }
        .error-input { border-color: red; }
        .error-message { color: red; font-size: 0.8em; margin-top: 0.25em; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; }
        .form-group input, .form-group select { width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
        .button.primary { background-color: #007bff; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; }
        .button.primary:hover { background-color: #0056b3; }
      `}</style>
    </div>
  );
}

export default FormNuevoGasto;
