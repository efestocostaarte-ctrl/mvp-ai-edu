import { motion } from 'framer-motion';
import { FaTrophy, FaStar, FaRocket, FaCrown, FaGraduationCap } from 'react-icons/fa';
import ProgressBar from './common/ProgressBar';
import { cn } from '../utils/cn';

const LEVEL_CONFIG = {
  junior: {
    name: 'Junior',
    icon: FaGraduationCap,
    color: 'accentBlue',
    description: 'Explorador Tech',
    nextLevel: 'mid',
    xpRequired: 1000,
    benefits: ['Acceso a laboratorios básicos', 'Comunidad de pares', 'Feedback de mentores']
  },
  mid: {
    name: 'Mid-Level',
    icon: FaRocket,
    color: 'accentOrange',
    description: 'Practicante',
    nextLevel: 'senior',
    xpRequired: 2500,
    benefits: ['Laboratorios avanzados', 'Peer review', 'Proyectos colaborativos']
  },
  senior: {
    name: 'Senior',
    icon: FaStar,
    color: 'accentPurple',
    description: 'Profesional',
    nextLevel: 'lead',
    xpRequired: 5000,
    benefits: ['Mentoría', 'Proyectos de impacto', 'Networking premium']
  },
  lead: {
    name: 'Lead',
    icon: FaCrown,
    color: 'accentRed',
    description: 'Líder Tech',
    nextLevel: 'mentor',
    xpRequired: 10000,
    benefits: ['Liderazgo técnico', 'Arquitectura de sistemas', 'Influencia en la comunidad']
  },
  mentor: {
    name: 'Mentor',
    icon: FaTrophy,
    color: 'accentGreen',
    description: 'Experto',
    nextLevel: null,
    xpRequired: null,
    benefits: ['Reconocimiento de la comunidad', 'Oportunidades de speaker', 'Acceso a beta features']
  }
};

const UserLevelCard = ({ 
  currentLevel = 'junior', 
  currentXP = 0, 
  className = '',
  showNextLevel = true 
}) => {
  const level = LEVEL_CONFIG[currentLevel];
  const nextLevel = showNextLevel && level.nextLevel ? LEVEL_CONFIG[level.nextLevel] : null;
  const progress = level.xpRequired ? (currentXP / level.xpRequired) * 100 : 100;
  const Icon = level.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "bg-gradient-to-br from-dark/90 to-dark/70 backdrop-blur-sm rounded-2xl p-6 border border-accentPurple/30 shadow-glowPurple",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className={cn(
          "p-4 rounded-xl bg-gradient-to-r",
          `from-${level.color} to-${level.color}Light`,
          "text-white shadow-lg"
        )}>
          <Icon className="text-2xl" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-light">{level.name}</h3>
          <p className="text-gray-400 text-sm">{level.description}</p>
        </div>
      </div>

      {/* Progress */}
      {level.xpRequired && (
        <div className="mb-6">
          <ProgressBar
            progress={Math.min(progress, 100)}
            label={`${currentXP} / ${level.xpRequired} XP`}
            color={level.color}
            animated={true}
          />
        </div>
      )}

      {/* Benefits */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-light mb-3">Beneficios actuales:</h4>
        <ul className="space-y-2">
          {level.benefits.map((benefit, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 text-sm text-gray-300"
            >
              <div className="w-1.5 h-1.5 bg-accentPurple rounded-full" />
              {benefit}
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Next Level */}
      {nextLevel && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="border-t border-gray-700 pt-4"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-400">Siguiente nivel:</span>
            <span className="text-sm font-bold text-accentPurple">{nextLevel.name}</span>
          </div>
          <div className="text-xs text-gray-500">
            {nextLevel.xpRequired - currentXP} XP restantes
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default UserLevelCard;

