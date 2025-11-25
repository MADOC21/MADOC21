import React, { useState, useRef } from 'react';

const StudyPractice = () => {
  const [sumillado, setSumillado] = useState('');
  const [summary, setSummary] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const contentRef = useRef(null);

  const initialText = "La inteligencia artificial (IA) es una rama de la informática que busca simular la inteligencia humana en máquinas. A través de algoritmos y grandes cantidades de datos, los sistemas de IA pueden aprender, razonar y resolver problemas complejos. Hoy en día, esta tecnología se utiliza en diversas áreas, desde asistentes virtuales en nuestros teléfonos hasta diagnósticos médicos avanzados, transformando la manera en que vivimos y trabajamos.";

  const handleUnderline = () => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    // This is a simple implementation using execCommand which works in most browsers for contentEditable
    // Note: execCommand is deprecated but still widely supported for simple cases like this.
    document.execCommand('styleWithCSS', false, true);
    document.execCommand('hiliteColor', false, '#fef08a'); // yellow-200
  };

  const handleReset = () => {
    if (contentRef.current) {
        contentRef.current.innerHTML = initialText;
    }
    setSumillado('');
    setSummary('');
    setShowFeedback(false);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-4xl mx-auto my-8">
      <h2 className="text-2xl font-bold mb-4 text-blue-800">Práctica de Estudio: Subrayado, Sumillado y Resumen</h2>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">1. Subrayado</h3>
        <p className="text-sm text-gray-600 mb-2">Selecciona el texto y haz clic en "Subrayar" para resaltar las ideas principales.</p>
        <button
          onClick={handleUnderline}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-1 px-3 rounded mb-2 text-sm"
        >
          ✏️ Subrayar Selección
        </button>
        <div
          ref={contentRef}
          contentEditable
          suppressContentEditableWarning
          className="p-4 border border-gray-300 rounded min-h-[100px] leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500"
          style={{ whiteSpace: 'pre-wrap' }}
        >
          {initialText}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">2. Sumillado (Anotaciones al margen)</h3>
          <p className="text-sm text-gray-600 mb-2">Escribe aquí las ideas clave de cada parte del texto.</p>
          <textarea
            value={sumillado}
            onChange={(e) => setSumillado(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ej: Def. de IA..."
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">3. Resumen</h3>
          <p className="text-sm text-gray-600 mb-2">Redacta un breve resumen integrando las ideas subrayadas.</p>
          <textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="La IA es..."
          />
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setShowFeedback(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition duration-200"
        >
          ✅ Revisar / Ver Evaluación
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded transition duration-200"
        >
          🔄 Reiniciar
        </button>
      </div>

      {showFeedback && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 animate-fade-in">
          <h3 className="text-xl font-bold text-green-800 mb-4">Retroalimentación del Experto</h3>

          <div className="mb-4">
            <h4 className="font-bold text-green-700">✓ Subrayado Correcto (Ideas Principales)</h4>
            <p className="p-3 bg-white rounded border border-green-100 text-gray-800">
              "La <span className="bg-yellow-200 font-semibold">inteligencia artificial (IA)</span> es una rama de la informática que busca <span className="bg-yellow-200 font-semibold">simular la inteligencia humana</span> en máquinas. ... los sistemas de IA pueden <span className="bg-yellow-200 font-semibold">aprender, razonar y resolver problemas</span>... esta tecnología se utiliza en <span className="bg-yellow-200 font-semibold">diversas áreas</span>... <span className="bg-yellow-200 font-semibold">transformando la manera en que vivimos y trabajamos</span>."
            </p>
            <p className="text-sm text-gray-600 mt-1">
              <strong>Tip:</strong> Solo subraya las palabras clave que cargan el significado (sustantivos, verbos principales). Evita subrayar oraciones completas.
            </p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold text-green-700">✓ Ejemplo de Sumillado Claro</h4>
            <ul className="list-disc list-inside bg-white p-3 rounded border border-green-100 text-gray-800">
              <li>Definición de IA: simular inteligencia humana.</li>
              <li>Capacidades: aprender y resolver problemas.</li>
              <li>Impacto actual: uso en diversas áreas y transformación social.</li>
            </ul>
            <p className="text-sm text-gray-600 mt-1">
              <strong>Tip:</strong> El sumillado son frases cortas o palabras al margen que resumen cada idea.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-green-700">✓ Resumen Sugerido</h4>
            <p className="p-3 bg-white rounded border border-green-100 text-gray-800">
              La inteligencia artificial es una tecnología informática que simula capacidades humanas como el aprendizaje y el razonamiento. Actualmente, se aplica en múltiples sectores, modificando profundamente nuestra vida cotidiana y laboral.
            </p>
            <p className="text-sm text-gray-600 mt-1">
              <strong>Cómo hacer un buen resumen:</strong>
              <br/>1. Lee y comprende.
              <br/>2. Subraya las ideas principales.
              <br/>3. Redacta con tus propias palabras conectando esas ideas (sin copiar y pegar).
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyPractice;
