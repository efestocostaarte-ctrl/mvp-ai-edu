import { motion } from 'framer-motion';

export default function PostNuevo({ onPost }) {
  return (
    <motion.form initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-900 p-6 rounded-xl shadow-2xl mb-6 border border-blue-700" onSubmit={e => {
      e.preventDefault();
      const autor = e.target.autor.value;
      const contenido = e.target.contenido.value;
      const etiqueta = e.target.etiqueta.value;
      onPost({ autor, contenido, etiqueta, fecha: new Date().toLocaleString(), respuestas: 0 });
      e.target.reset();
    }}>
      <h3 className="text-lg font-bold text-blue-400 mb-2">Nuevo Post</h3>
      <input name="autor" placeholder="Tu nombre" className="w-full mb-2 p-2 rounded bg-gray-800 text-gray-200" required />
      <textarea name="contenido" placeholder="¿Qué quieres compartir?" className="w-full mb-2 p-2 rounded bg-gray-800 text-gray-200" required />
      <input name="etiqueta" placeholder="Etiqueta (ej: duda, tip, reto)" className="w-full mb-2 p-2 rounded bg-gray-800 text-gray-200" required />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Publicar</button>
    </motion.form>
  );
}
