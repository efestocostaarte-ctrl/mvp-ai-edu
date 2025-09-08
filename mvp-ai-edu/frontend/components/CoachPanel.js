import { motion } from 'framer-motion';

export default function CoachPanel({ tips }) {
  return (
    <motion.aside initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 300, opacity: 0 }} className="fixed right-0 top-0 h-full w-80 bg-gray-950/90 border-l-2 border-purple-700 shadow-2xl p-6 z-50 flex flex-col gap-4">
      <h3 className="text-lg font-bold text-accentPurple mb-2">IA Coach</h3>
      {tips.map((tip, i) => (
        <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.2 }} className="bg-gray-900 p-3 rounded-xl border border-purple-800 text-gray-200">
          {tip}
        </motion.div>
      ))}
    </motion.aside>
  );
}
