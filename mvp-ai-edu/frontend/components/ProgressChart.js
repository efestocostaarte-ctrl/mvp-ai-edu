import { motion } from 'framer-motion';
import { Bar } from 'react-chartjs-2';

export default function ProgressChart({ labsCompleted, reviewsDone, forumPosts }) {
  const data = {
    labels: ['Laboratorios', 'Peer Reviews', 'Foros'],
    datasets: [
      {
        label: 'Progreso',
        data: [labsCompleted, reviewsDone, forumPosts],
        backgroundColor: ['#8E2DE2', '#FF7F50', '#FF4C4C'],
      },
    ],
  };
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-900 p-6 rounded-xl shadow-2xl mb-6 border border-orange-700">
      <h3 className="text-lg font-bold text-orange-400 mb-2">Progreso y Métricas</h3>
      <Bar data={data} />
    </motion.div>
  );
}
