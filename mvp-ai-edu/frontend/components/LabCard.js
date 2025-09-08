import { memo } from 'react';
import Link from 'next/link';
import { FaFlask, FaCheckCircle, FaUsers, FaClock, FaStar } from 'react-icons/fa';
import { cn } from '../utils/cn';

const ICONS = {
  FaFlask,
  FaCheckCircle,
  FaUsers
};

const DIFFICULTY_COLORS = {
  'Básico': 'text-accentGreen',
  'Intermedio': 'text-accentOrange',
  'Avanzado': 'text-accentRed',
  'Todos los niveles': 'text-accentBlue'
};

const LabCard = memo(({ 
  id, 
  title, 
  description, 
  icon, 
  difficulty = 'Intermedio',
  duration = '2-3 horas',
  skills = [],
  completed = false,
  className = ''
}) => {
  const Icon = ICONS[icon] || FaFlask;

  return (
    <Link href={`/lab/${id}`} className="group block">
      <div className={cn(
        "bg-dark/80 backdrop-blur-sm rounded-2xl p-6 shadow-neumorph border border-accentPurple/30 transition-all duration-300 hover:shadow-glowPurple hover:scale-105 hover:border-accentPurple flex flex-col h-full",
        completed && "border-accentGreen/50 bg-accentGreen/5",
        className
      )}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "p-3 rounded-xl transition-colors",
              completed ? "bg-accentGreen/20 text-accentGreen" : "bg-accentPurple/20 text-accentPurple"
            )}>
              <Icon className="text-2xl" />
            </div>
            {completed && (
              <FaCheckCircle className="text-accentGreen text-xl" />
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <FaClock className="text-xs" />
            <span>{duration}</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-light mb-2 group-hover:text-accentPurple transition-colors">
            {title}
          </h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-3">
            {description}
          </p>
        </div>

        {/* Footer */}
        <div className="space-y-3">
          {/* Difficulty */}
          <div className="flex items-center gap-2">
            <FaStar className="text-xs text-accentOrange" />
            <span className={cn("text-sm font-medium", DIFFICULTY_COLORS[difficulty] || DIFFICULTY_COLORS['Intermedio'])}>
              {difficulty}
            </span>
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {skills.slice(0, 3).map((skill, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-accentPurple/20 text-accentPurple text-xs rounded-md"
                >
                  {skill}
                </span>
              ))}
              {skills.length > 3 && (
                <span className="px-2 py-1 bg-gray-700 text-gray-400 text-xs rounded-md">
                  +{skills.length - 3} más
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
});

LabCard.displayName = 'LabCard';

export default LabCard;
