import { motion } from 'framer-motion';

export default function MiniLesson({ title, content, onContinue }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} className="bg-gray-900 p-6 rounded-xl shadow-2xl mb-6 border border-purple-700">
      <h2 className="text-xl font-bold text-accentPurple mb-2">{title}</h2>
      <div className="text-gray-300 mb-4">{content}</div>
      <button onClick={onContinue} className="px-4 py-2 bg-purple-700 text-white rounded font-bold">Comenzar laboratorio</button>
    </motion.div>
  );
}
