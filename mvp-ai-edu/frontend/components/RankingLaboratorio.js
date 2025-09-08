import { motion } from 'framer-motion';

export default function RankingLaboratorio({ ranking }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-900 p-6 rounded-xl shadow-2xl mb-6 border border-green-700">
      <h3 className="text-lg font-bold text-green-400 mb-2">Ranking del Laboratorio</h3>
      <ol className="list-decimal ml-6">
        {ranking.map((user, i) => (
          <li key={i} className="mb-1 text-gray-200">
            <span className="font-bold text-accentPurple">{user.nombre}</span> - <span className="text-orange-400">{user.xp} XP</span> - <span className="text-xs bg-green-800 px-2 py-1 rounded">{user.nivel}</span>
          </li>
        ))}
      </ol>
    </motion.div>
  );
}
