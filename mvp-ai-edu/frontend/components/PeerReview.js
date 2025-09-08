import { useState } from "react";

export default function PeerReview({ labId, userResults }) {
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    await fetch(`/api/peer/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ labId, feedback }),
    });
    setSubmitted(true);
  };

  return (
    <div className="bg-gray-900 p-6 rounded-xl shadow-xl mt-8">
      <h3 className="text-lg font-bold mb-2">Peer Review</h3>
      <textarea value={feedback} onChange={e => setFeedback(e.target.value)} className="w-full p-2 rounded bg-gray-800 text-white mb-2" rows={4} placeholder="Escribe tu retroalimentación..." />
      <button onClick={handleSubmit} disabled={submitted || !feedback} className="px-4 py-2 bg-blue-700 text-white rounded font-bold">Enviar feedback</button>
      {submitted && <div className="mt-2 text-green-400">¡Feedback enviado!</div>}
    </div>
  );
}
