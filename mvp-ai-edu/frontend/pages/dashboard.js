import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaTrophy, FaRocket, FaUsers, FaChartLine, FaCode, FaBrain, FaStar } from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";
import UserLevelCard from "../components/UserLevelCard";
import ProgressBar from "../components/common/ProgressBar";
import AnimatedSection from "../components/common/AnimatedSection";
import { apiService } from "../services/api";
import toast from "react-hot-toast";
import PeerReview from '../components/PeerReview';
import XPBadge from '../components/XPBadge';
import RankingGlobal from '../components/RankingGlobal';
import ForoComunidad from '../components/ForoComunidad';
import RankingLaboratorio from '../components/RankingLaboratorio';
import PostNuevo from '../components/PostNuevo';

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [userStats, setUserStats] = useState({
    completedLabs: 0,
    totalXP: 0,
    currentLevel: "junior",
    nextLevelXP: 1000,
    peerReviews: 0,
    projects: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([
    { autor: "Ana", contenido: "¿Alguien tiene tips para el dashboard de ventas?", etiqueta: "duda", fecha: "2024-06-01 10:00", respuestas: 2 },
    { autor: "Luis", contenido: "Comparto mi visualización de margen por producto.", etiqueta: "tip", fecha: "2024-06-01 09:30", respuestas: 1 }
  ]);

  const laboratoriosIniciales = [
    {
      nombre: "Power BI - Finanzas y Ventas",
      descripcion: "Construye un dashboard de ventas y rentabilidad usando Superstore o AdventureWorks. Analiza ingresos, margen, productos top y segmentación de clientes.",
      dataset: "Superstore / AdventureWorks (CSV)",
      objetivo: "Dashboard de ventas y rentabilidad por región y categoría.",
      nivel: "Intermedio",
      tipo: "powerbi",
      enlaceDataset: "https://www.kaggle.com/datasets/superstore-dataset",
      enlacePBIX: "/data/powerbi/superstore.pbix"
    },
    {
      nombre: "Power BI - Supply Chain & Operaciones",
      descripcion: "Analiza eficiencia logística y tiempos de entrega con datos de Chicago Taxi o Retail Logistics. Evalúa tiempos promedio, costos y estacionalidad.",
      dataset: "Chicago Taxi / Retail Logistics (CSV)",
      objetivo: "Dashboard de eficiencia logística y costos operativos.",
      nivel: "Avanzado",
      tipo: "powerbi",
      enlaceDataset: "https://console.cloud.google.com/marketplace/details/bigquery-public-data/chicago-taxi-trips",
      enlacePBIX: "/data/powerbi/chicago_taxi.pbix"
    },
    {
      nombre: "Gemini AI - Análisis de Sentimientos",
      descripcion: "Clasifica y analiza reseñas de productos/servicios usando Gemini AI. Obtén nube de palabras, clasificación y resumen automático.",
      dataset: "Amazon Reviews / Yelp Dataset (CSV)",
      objetivo: "Análisis de sentimientos y generación de insights automáticos.",
      nivel: "Avanzado",
      tipo: "gemini",
      enlaceDataset: "https://www.kaggle.com/datasets/amazon-reviews",
      endpoint: "/labs/gemini-sentiment"
    }
  ];

  useEffect(() => {
    if (isAuthenticated) {
      loadUserData();
    }
  }, [isAuthenticated]);

  const loadUserData = async () => {
    try {
      setLoading(true);
      // TODO: Implementar llamadas reales a la API
      // const stats = await apiService.getUserStats();
      // const activity = await apiService.getRecentActivity();
      
      // Datos simulados por ahora
      setUserStats({
        completedLabs: 12,
        totalXP: 2500,
        currentLevel: "mid",
        nextLevelXP: 5000,
        peerReviews: 8,
        projects: 5
      });
      
      setRecentActivity([
        { type: "lab_completed", title: "Machine Learning Básico", time: "2 horas ago" },
        { type: "peer_review", title: "Revisión enviada", time: "1 día ago" },
        { type: "level_up", title: "¡Nivel Mid alcanzado!", time: "3 días ago" },
      ]);
    } catch (error) {
      toast.error("Error al cargar datos del usuario");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-dark text-light font-tech flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-accentRed mb-4">Acceso Requerido</h2>
          <p className="text-gray-400">Por favor inicia sesión para acceder al dashboard</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-dark text-light font-tech flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-accentPurple border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark text-light font-tech">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <AnimatedSection delay={0.1}>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-accentPurple mb-2">
              ¡Bienvenido, {user?.displayName || user?.email}!
            </h1>
            <p className="text-gray-400 text-lg">
              Tu centro de control para el aprendizaje y crecimiento profesional
            </p>
          </div>
        </AnimatedSection>

        {/* Tabs */}
        <AnimatedSection delay={0.2}>
          <div className="flex gap-2 mb-8">
            {[
              { id: "overview", label: "Resumen", icon: FaChartLine },
              { id: "labs", label: "Laboratorios", icon: FaCode },
              { id: "reviews", label: "Peer Reviews", icon: FaUsers },
              { id: "portfolio", label: "Portafolio", icon: FaTrophy }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-accentPurple text-light shadow-glowPurple"
                      : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-light"
                  }`}
                >
                  <Icon className="text-lg" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Content */}
        <AnimatedSection delay={0.3}>
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* User Level Card */}
              <div className="lg:col-span-1">
                <UserLevelCard
                  currentLevel={userStats.currentLevel}
                  currentXP={userStats.totalXP}
                />
              </div>

              {/* Stats Grid */}
              <div className="lg:col-span-2 grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-br from-accentPurple/20 to-accentPurple/5 rounded-xl p-6 border border-accentPurple/30"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <FaCode className="text-accentPurple text-2xl" />
                    <h3 className="text-xl font-bold text-light">Laboratorios</h3>
                  </div>
                  <div className="text-3xl font-bold text-accentPurple mb-2">
                    {userStats.completedLabs}
                  </div>
                  <p className="text-gray-400 text-sm">Completados</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-br from-accentOrange/20 to-accentOrange/5 rounded-xl p-6 border border-accentOrange/30"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <FaUsers className="text-accentOrange text-2xl" />
                    <h3 className="text-xl font-bold text-light">Peer Reviews</h3>
                  </div>
                  <div className="text-3xl font-bold text-accentOrange mb-2">
                    {userStats.peerReviews}
                  </div>
                  <p className="text-gray-400 text-sm">Realizados</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                  className="bg-gradient-to-br from-accentGreen/20 to-accentGreen/5 rounded-xl p-6 border border-accentGreen/30"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <FaTrophy className="text-accentGreen text-2xl" />
                    <h3 className="text-xl font-bold text-light">Proyectos</h3>
                  </div>
                  <div className="text-3xl font-bold text-accentGreen mb-2">
                    {userStats.projects}
                  </div>
                  <p className="text-gray-400 text-sm">En portafolio</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 }}
                  className="bg-gradient-to-br from-accentBlue/20 to-accentBlue/5 rounded-xl p-6 border border-accentBlue/30"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <FaStar className="text-accentBlue text-2xl" />
                    <h3 className="text-xl font-bold text-light">XP Total</h3>
                  </div>
                  <div className="text-3xl font-bold text-accentBlue mb-2">
                    {userStats.totalXP.toLocaleString()}
                  </div>
                  <p className="text-gray-400 text-sm">Puntos de experiencia</p>
                </motion.div>
              </div>
            </div>
          )}

          {activeTab === "labs" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-light mb-6">Mis Laboratorios</h2>
              {/* TODO: Implementar lista de laboratorios del usuario */}
              <div className="text-center py-12 text-gray-400">
                <FaCode className="text-6xl mx-auto mb-4 opacity-50" />
                <p>Próximamente: Tus laboratorios en progreso y completados</p>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-light mb-6">Peer Reviews</h2>
              {/* TODO: Implementar lista de peer reviews */}
              <div className="text-center py-12 text-gray-400">
                <FaUsers className="text-6xl mx-auto mb-4 opacity-50" />
                <p>Próximamente: Tus revisiones y feedback recibido</p>
              </div>
            </div>
          )}

          {activeTab === "portfolio" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-light mb-6">Mi Portafolio</h2>
              {/* TODO: Implementar portafolio del usuario */}
              <div className="text-center py-12 text-gray-400">
                <FaTrophy className="text-6xl mx-auto mb-4 opacity-50" />
                <p>Próximamente: Tus proyectos y logros</p>
              </div>
            </div>
          )}
        </AnimatedSection>

        {/* Recent Activity */}
        <AnimatedSection delay={0.8}>
          <div className="mt-12">
            <h3 className="text-xl font-bold text-light mb-6">Actividad Reciente</h3>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="bg-gray-800/50 rounded-lg p-4 border border-gray-700"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accentPurple rounded-full"></div>
                    <span className="text-light font-medium">{activity.title}</span>
                    <span className="text-gray-400 text-sm ml-auto">{activity.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Laboratorios Disponibles */}
        <div className="max-w-3xl mx-auto mt-10">
          <h3 className="text-2xl font-bold mb-4">Laboratorios Disponibles</h3>
          <div className="grid gap-6">
            {laboratoriosIniciales.map((lab, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="p-6 rounded-xl bg-gray-900 border-l-4 border-blue-500 shadow-xl flex flex-col gap-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">{lab.nombre}</span>
                  <span className="px-2 py-1 bg-blue-700 rounded-full text-xs">{lab.nivel}</span>
                </div>
                <span className="text-gray-300 text-md italic">{lab.descripcion}</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2 py-1 bg-gray-800 rounded text-xs border border-blue-600">Dataset: <a href={lab.enlaceDataset} target="_blank" rel="noopener noreferrer" className="text-accentPurple underline">{lab.dataset}</a></span>
                  {lab.tipo === "powerbi" && (
                    <span className="px-2 py-1 bg-green-800 rounded text-xs border border-green-600">Descargar PBIX: <a href={lab.enlacePBIX} className="text-green-300 underline">Ejemplo</a></span>
                  )}
                  {lab.tipo === "gemini" && (
                    <span className="px-2 py-1 bg-purple-800 rounded text-xs border border-purple-600">API Gemini: <a href={lab.endpoint} className="text-purple-300 underline">Ejecutar</a></span>
                  )}
                </div>
                <span className="text-sm mt-2">Objetivo: <span className="font-semibold">{lab.objetivo}</span></span>
                <div className="flex gap-2 items-center mt-2">
                  <XPBadge xp={120} />
                  <PeerReview labId={lab.nombre} userResults={null} />
                </div>
                {/* Ranking por laboratorio */}
                <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.1 }} className="mt-4">
                  <RankingLaboratorio ranking={[
                    { nombre: "Ana", xp: 320, nivel: "Mid" },
                    { nombre: "Luis", xp: 290, nivel: "Junior" },
                    { nombre: "Sofía", xp: 250, nivel: "Junior" }
                  ]} />
                </motion.div>
              </div>
            ))}
          </div>
          {/* Ranking global */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-10">
            <RankingGlobal ranking={[
              { nombre: "Ana", xp: 3200, nivel: "Senior" },
              { nombre: "Luis", xp: 2900, nivel: "Mid" },
              { nombre: "Sofía", xp: 2500, nivel: "Mid" },
              { nombre: "Carlos", xp: 2100, nivel: "Junior" }
            ]} />
          </motion.div>
          {/* Foro comunidad */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-10">
            <PostNuevo onPost={post => setPosts([post, ...posts])} />
            <ForoComunidad posts={posts} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}