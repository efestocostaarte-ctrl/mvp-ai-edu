import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const ProgressBar = ({ 
  progress = 0, 
  label = '', 
  color = 'accentPurple',
  showPercentage = true,
  animated = true,
  className = ''
}) => {
  const [displayProgress, setDisplayProgress] = useState(0);

  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        setDisplayProgress(progress);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setDisplayProgress(progress);
    }
  }, [progress, animated]);

  const colorClasses = {
    accentPurple: 'from-accentPurple to-accentPurpleLight',
    accentOrange: 'from-accentOrange to-accentOrangeLight',
    accentRed: 'from-accentRed to-accentRedLight',
    accentBlue: 'from-accentBlue to-accentBlueLight',
    accentGreen: 'from-accentGreen to-accentGreenLight',
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-light">{label}</span>
          {showPercentage && (
            <span className="text-sm text-gray-400 font-tech">
              {Math.round(displayProgress)}%
            </span>
          )}
        </div>
      )}
      <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r ${colorClasses[color]} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${displayProgress}%` }}
          transition={{ 
            duration: animated ? 1.5 : 0,
            ease: "easeOut"
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;

