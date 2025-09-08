import Navbar from "../components/Navbar";
import Image from "next/image";

// Animación de fondo gradiente
const AnimatedBackground = () => (
  <div className="absolute inset-0 -z-10 w-full h-full animate-gradient bg-gradient-to-br from-accentPurple via-accentOrange to-accentRed opacity-60 blur-2xl"></div>
);

// Landing page futurista y tech
export default function Index() {
  return (
    <div className="relative min-h-screen bg-dark text-light font-tech overflow-hidden">
      <Navbar />
      <AnimatedBackground />
      <main className="flex flex-col items-center justify-center py-32 gap-20">
        {/* Hero institucional */}
        <section className="flex flex-col items-center gap-6 animate-fade-in">
          <Image src="/img/logo.png" alt="Logo MVP IA Edu" width={120} height={120} className="mb-4" />
          <h1 className="text-6xl md:text-7xl font-bold text-accentPurple drop-shadow-glowPurple text-center">
            MVP IA Edu
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl text-center">
            Plataforma profesional impulsada por IA para el aprendizaje, portafolio y validación de habilidades en ciencia de datos y tecnología.
          </p>
          <a
            href="/login"
            className="px-8 py-4 rounded-xl bg-accentPurple text-light font-bold text-xl shadow-glowPurple transition-all duration-300 hover:scale-105 hover:shadow-glowOrange mt-4"
          >
            Iniciar sesión / Registrarse
          </a>
        </section>
        {/* Sección Quiénes somos */}
        <section className="max-w-3xl w-full bg-dark/80 rounded-xl p-8 shadow-neumorph border border-accentPurple animate-fade-in-slow">
          <h2 className="text-3xl font-bold text-accentOrange mb-4">¿Quiénes somos?</h2>
          <p className="text-gray-400 text-lg">
            Somos una comunidad de expertos en IA, educación y tecnología, dedicada a crear experiencias de aprendizaje adaptativas y profesionales para el futuro laboral.
          </p>
        </section>
        {/* Sección Visión y valores */}
        <section className="max-w-3xl w-full bg-dark/80 rounded-xl p-8 shadow-neumorph border border-accentPurple animate-fade-in-slow">
          <h2 className="text-3xl font-bold text-accentPurple mb-4">Visión</h2>
          <p className="text-gray-400 text-lg mb-2">
            Ser la plataforma líder en formación profesional tech, impulsada por IA y validada por la industria.
          </p>
          <h3 className="text-xl font-bold text-accentOrange mb-2">Valores</h3>
          <ul className="list-disc ml-6 text-gray-400">
            <li>Innovación y adaptabilidad</li>
            <li>Accesibilidad y diversidad</li>
            <li>Validación real y portafolio profesional</li>
            <li>Colaboración y comunidad</li>
          </ul>
        </section>
        {/* Sección Niveles y paquetes */}
        <section className="max-w-5xl w-full animate-fade-in-slow">
          <h2 className="text-3xl font-bold text-accentPurple mb-8 text-center">Niveles y Paquetes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-dark/80 rounded-xl p-6 shadow-neumorph border border-accentOrange flex flex-col items-center">
              <h3 className="text-2xl font-bold text-accentOrange mb-2">Starter</h3>
              <p className="text-gray-400 text-center mb-2">Acceso a laboratorios básicos, portafolio y comunidad.</p>
              <span className="text-accentPurple font-bold text-xl">Gratis</span>
            </div>
            <div className="bg-dark/80 rounded-xl p-6 shadow-neumorph border border-accentPurple flex flex-col items-center">
              <h3 className="text-2xl font-bold text-accentPurple mb-2">Pro</h3>
              <p className="text-gray-400 text-center mb-2">Laboratorios avanzados, validación IA, peer-review y dashboard profesional.</p>
              <span className="text-accentOrange font-bold text-xl">$19/mes</span>
            </div>
            <div className="bg-dark/80 rounded-xl p-6 shadow-neumorph border border-accentRed flex flex-col items-center">
              <h3 className="text-2xl font-bold text-accentRed mb-2">Enterprise</h3>
              <p className="text-gray-400 text-center mb-2">Soluciones personalizadas, integración con empresas y analítica avanzada.</p>
              <span className="text-accentBlue font-bold text-xl">A consultar</span>
            </div>
          </div>
        </section>
        {/* Espacio para futuras integraciones */}
        <section className="max-w-3xl w-full bg-dark/80 rounded-xl p-8 shadow-neumorph border border-accentBlue animate-fade-in-slow text-center">
          <h2 className="text-2xl font-bold text-accentBlue mb-4">¿Quieres integrar tu empresa, API, o módulo?</h2>
          <p className="text-gray-400 text-lg">
            Esta landing está lista para crecer: puedes agregar secciones de partners, testimonios, roadmap, blog, contacto, etc.
          </p>
        </section>
      </main>
    </div>
  );
}
