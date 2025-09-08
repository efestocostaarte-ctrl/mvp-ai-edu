import { useState } from 'react';
import { FaFilter, FaSearch, FaSort } from 'react-icons/fa';
import LabCard from '../components/LabCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';
import { useLabs } from '../hooks/useLabs';
import { cn } from '../utils/cn';

const DIFFICULTY_FILTERS = ['Todos', 'Básico', 'Intermedio', 'Avanzado'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Más recientes' },
  { value: 'difficulty', label: 'Por dificultad' },
  { value: 'duration', label: 'Por duración' }
];

export default function Lab() {
  const { labs, loading, error } = useLabs();
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('Todos');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  // Filtrar y ordenar laboratorios
  const filteredLabs = labs
    .filter(lab => {
      const matchesSearch = lab.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           lab.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           lab.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesDifficulty = difficultyFilter === 'Todos' || lab.difficulty === difficultyFilter;
      return matchesSearch && matchesDifficulty;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'difficulty':
          const difficultyOrder = { 'Básico': 1, 'Intermedio': 2, 'Avanzado': 3 };
          return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
        case 'duration':
          return a.duration.localeCompare(b.duration);
        default:
          return 0;
      }
    });

  if (loading) {
    return (
      <div className="relative bg-dark min-h-screen p-8 text-light font-tech">
        <LoadingSpinner size="lg" text="Cargando laboratorios adaptativos..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative bg-dark min-h-screen p-8 text-light font-tech flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-accentRed mb-4">Error al cargar laboratorios</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <Button onClick={() => window.location.reload()}>
            Reintentar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-dark min-h-screen p-4 sm:p-8 text-light font-tech">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-accentPurple mb-4 drop-shadow-glowPurple animate-fade-in">
            Laboratorios de Datos
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Explora laboratorios adaptativos diseñados por IA para tu nivel y objetivos de aprendizaje.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar laboratorios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-dark/80 border border-accentPurple/30 rounded-lg text-light placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accentPurple focus:border-transparent"
            />
          </div>

          {/* Filter Toggle */}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            <FaFilter className="mr-2" />
            Filtros
          </Button>

          {/* Filters */}
          <div className={cn(
            "space-y-4 transition-all duration-300",
            showFilters ? "block" : "hidden md:block"
          )}>
            <div className="flex flex-wrap gap-4">
              {/* Difficulty Filter */}
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm">Dificultad:</span>
                <div className="flex gap-1">
                  {DIFFICULTY_FILTERS.map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setDifficultyFilter(filter)}
                      className={cn(
                        "px-3 py-1 text-sm rounded-full transition-colors",
                        difficultyFilter === filter
                          ? "bg-accentPurple text-light"
                          : "bg-gray-700 text-gray-400 hover:bg-gray-600"
                      )}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Options */}
              <div className="flex items-center gap-2">
                <FaSort className="text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-dark/80 border border-accentPurple/30 rounded-lg px-3 py-1 text-light text-sm focus:outline-none focus:ring-2 focus:ring-accentPurple"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400">
            {filteredLabs.length} laboratorio{filteredLabs.length !== 1 ? 's' : ''} encontrado{filteredLabs.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Labs Grid */}
        {filteredLabs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLabs.map((lab) => (
              <LabCard
                key={lab.id}
                id={lab.id}
                title={lab.title}
                description={lab.description}
                icon={lab.icon}
                difficulty={lab.difficulty}
                duration={lab.duration}
                skills={lab.skills}
                completed={false} // TODO: Implementar estado de completado
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-xl font-bold text-gray-400 mb-2">
              No se encontraron laboratorios
            </h3>
            <p className="text-gray-500">
              Intenta ajustar tus filtros de búsqueda
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-accentPurple/20 to-accentOrange/20 rounded-2xl p-8 border border-accentPurple/30">
            <h3 className="text-2xl font-bold text-light mb-4">
              ¿No encuentras lo que buscas?
            </h3>
            <p className="text-gray-400 mb-6">
              Nuestro sistema de IA puede crear laboratorios personalizados para tus necesidades específicas.
            </p>
            <Button size="lg">
              Solicitar Laboratorio Personalizado
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
