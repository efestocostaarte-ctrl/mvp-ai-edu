import { useState } from "react";
import { Bar } from 'react-chartjs-2';
import WordCloud from 'react-wordcloud';

export default function GeminiSentimentLab() {
  const [results, setResults] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/labs/gemini-sentiment', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    setResults(data);
    setLoading(false);
  };

  const sentiments = results.reduce((acc, r) => {
    acc[r.sentiment] = (acc[r.sentiment] || 0) + 1;
    return acc;
  }, {});

  const keywords = results.flatMap(r => r.keywords);

  return (
    <div className="max-w-2xl mx-auto p-8 bg-gray-900 rounded-xl shadow-2xl mt-10">
      <h2 className="text-2xl font-bold mb-4">Laboratorio Gemini AI - Análisis de Sentimientos</h2>
      <input type="file" accept=".csv" onChange={handleFileChange} className="mb-4" />
      <button onClick={handleUpload} disabled={!file || loading} className="px-4 py-2 bg-purple-700 text-white rounded font-bold">{loading ? 'Analizando...' : 'Ejecutar análisis'}</button>
      {results.length > 0 && (
        <>
          <div className="mt-8">
            <h3 className="font-semibold mb-2">Clasificación de Sentimientos</h3>
            <Bar data={{
              labels: Object.keys(sentiments),
              datasets: [{
                label: 'Cantidad',
                data: Object.values(sentiments),
                backgroundColor: ['#8E2DE2', '#FF4C4C', '#00FFB2'],
              }],
            }} />
          </div>
          <div className="mt-8">
            <h3 className="font-semibold mb-2">Nube de Palabras</h3>
            <WordCloud words={keywords.map(k => ({ text: k, value: 10 }))} />
          </div>
          <div className="mt-8">
            <h3 className="font-semibold mb-2">Resumen Ejecutivo</h3>
            <div className="bg-gray-800 p-4 rounded text-purple-300 font-mono">
              {results[0].summary}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
