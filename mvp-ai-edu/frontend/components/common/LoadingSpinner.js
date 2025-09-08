import { memo } from 'react';

const LoadingSpinner = memo(({ size = 'md', text = 'Cargando...' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8">
      <div 
        className={`${sizeClasses[size]} animate-spin rounded-full border-4 border-accentPurple border-t-transparent`}
        role="status"
        aria-label="Cargando"
      />
      {text && (
        <p className="text-accentPurple font-tech text-lg animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
});

LoadingSpinner.displayName = 'LoadingSpinner';

export default LoadingSpinner;

