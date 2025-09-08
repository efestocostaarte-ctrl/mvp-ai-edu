// pages/lab/[labId].js
import { useRouter } from "next/router";
import Image from "next/image";
import { FaFlask, FaCheckCircle, FaUsers } from "react-icons/fa";
import { useState, useEffect } from "react";
import PowerBIEmbed from '../../components/PowerBIEmbed';

const ICONS = { FaFlask, FaCheckCircle, FaUsers };

export default function LabDetail() {
  const router = useRouter();
  const { labId } = router.query;
  const [lab, setLab] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [aiMessages, setAiMessages] = useState([]);
  const [userInput, setUserInput] = useState("");

  useEffect(() => {
    if (!labId) return;
    async function fetchLab() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/labs/${labId}`);
        if (!res.ok) throw new Error("Error al obtener laboratorio");
        const data = await res.json();
        setLab({
          ...data,
          icon: ICONS[data.icon] || FaFlask
        });
      } catch (err) {
        setError("No se pudo cargar el laboratorio.");
      }
      setLoading(false);
    }
    fetchLab();
  }, [labId]);

  // Enviar mensaje al backend IA
  const handleSend = async () => {
    if (!userInput) return;
    setAiMessages(msgs => [...msgs, { sender: "user", text: userInput }]);
    setUserInput("");
    try {
      const res = await fetch(`/api/labs/${labId}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userInput })
      });
      const data = await res.json();
      setAiMessages(msgs => [...msgs, { sender: "ai", text: data.reply }]);
    } catch {
      setAiMessages(msgs => [...msgs, { sender: "ai", text: "Error al conectar con la IA." }]);
    }
  };

  if (loading) return <div className="text-accentOrange text-xl p-8">Cargando laboratorio...</div>;
  if (error) return <div className="text-accentRed text-xl p-8">{error}</div>;
  if (!lab) return null;

  const reportIds = {
    "Power BI - Finanzas y Ventas": "TU_ID_SUPERSTORE",
    "Power BI - Supply Chain & Operaciones": "TU_ID_CHICAGO_TAXI"
  };

  const labType = lab.tipo;
  const reportId = reportIds[lab.nombre] || null;

  return (
    <div className="relative bg-dark min-h-screen p-8 text-light font-tech overflow-hidden">
      <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
        <div className="flex flex-col items-center">
          {lab.img && <Image src={lab.img} alt={lab.title} width={96} height={96} className="rounded-xl mb-4" />}
          {lab.icon && <lab.icon className="text-accentPurple text-5xl mb-2" />}
        </div>
        <div>
          <h1 className="text-4xl font-bold text-accentPurple mb-2 drop-shadow-glowPurple">{lab.title}</h1>
          <p className="text-gray-400 text-lg mb-4">{lab.description}</p>
          {lab.resources && lab.resources.length > 0 && (
            <div className="mb-4">
              <h2 className="text-accentOrange font-bold mb-2">Recursos:</h2>
              <ul className="list-disc ml-6">
                {lab.resources.map((r, idx) => (
                  <li key={idx}><a href={r.url} className="text-accentBlue hover:underline" target="_blank" rel="noopener noreferrer">{r.label}</a></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      {/* Pasos/actividades del laboratorio */}
      {lab.steps && lab.steps.length > 0 && (
        <div className="mb-8">
          <h2 className="text-accentPurple font-bold mb-4">Actividades:</h2>
          <ol className="list-decimal ml-6">
            {lab.steps.map((step, idx) => (
              <li key={idx} className="mb-2 text-gray-300">{step}</li>
            ))}
          </ol>
        </div>
      )}
      {/* Chat IA */}
      <div className="fixed bottom-8 right-8 z-50">
        <div className="w-96 bg-dark border border-accentPurple rounded-xl shadow-lg p-4 animate-fade-in">
          <h3 className="text-accentPurple font-bold mb-2">Chat IA Laboratorio</h3>
          <div className="h-40 overflow-y-auto text-gray-400 mb-2 text-sm flex flex-col gap-2">
            {aiMessages.map((msg, idx) => (
              <div key={idx} className={msg.sender === "ai" ? "text-accentPurple" : "text-accentOrange"}>{msg.text}</div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={userInput}
              onChange={e => setUserInput(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-dark border border-accentPurple text-light focus:outline-none focus:ring-2 focus:ring-accentPurple"
              placeholder="Escribe tu mensaje..."
            />
            <button
              className="px-3 py-2 rounded-lg bg-accentPurple text-light font-bold hover:bg-accentOrange transition-all"
              onClick={handleSend}
            >Enviar</button>
          </div>
        </div>
      </div>
      {/* Espacio para publicidad */}
      <div className="w-full max-w-2xl h-24 mt-12 bg-dark/80 border-dashed border-2 border-accentOrange flex items-center justify-center rounded-xl text-gray-400 text-lg mx-auto animate-fade-in-slow">
        Publicidad aquí
      </div>
      {/* Visualización Power BI */}
      {labType === 'powerbi' && (
        <div className="mt-8">
          <h3 className="font-semibold mb-2">Visualización Power BI</h3>
          <PowerBIEmbed reportId={reportId} />
        </div>
      )}
    </div>
  );
}
