import { motion } from 'framer-motion';

export default function ForoComunidad({ posts }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-900 p-6 rounded-xl shadow-2xl mb-6 border border-blue-700">
      <h3 className="text-lg font-bold text-blue-400 mb-2">Foro de la Comunidad</h3>
      <ul className="space-y-3">
        {posts.map((post, i) => (
          <li key={i} className="bg-gray-800 p-3 rounded-lg border border-gray-700">
            <div className="flex items-center mb-1">
              <span className="font-bold text-accentPurple mr-2">{post.autor}</span>
              <span className="text-xs text-gray-400">{post.fecha}</span>
            </div>
            <div className="text-gray-200 mb-2">{post.contenido}</div>
            <div className="flex gap-2">
              <span className="text-xs bg-green-800 px-2 py-1 rounded">{post.etiqueta}</span>
              <span className="text-xs bg-yellow-800 px-2 py-1 rounded">{post.respuestas} respuestas</span>
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
