import { memo, forwardRef } from 'react';
import { cn } from '../../utils/cn';

const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  loading = false,
  disabled = false,
  className = '',
  ...props 
}, ref) => {
  const baseClasses = 'inline-flex items-center justify-center font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-accentPurple text-light hover:bg-accentPurpleLight shadow-glowPurple hover:shadow-glowOrange focus:ring-accentPurple',
    secondary: 'bg-dark text-light border border-accentPurple hover:bg-accentPurple hover:text-dark focus:ring-accentPurple',
    danger: 'bg-accentRed text-light hover:bg-accentRedLight shadow-glowRed focus:ring-accentRed',
    ghost: 'bg-transparent text-accentPurple hover:bg-accentPurple hover:text-light focus:ring-accentPurple'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-md',
    md: 'px-4 py-2 text-base rounded-lg',
    lg: 'px-6 py-3 text-lg rounded-xl',
    xl: 'px-8 py-4 text-xl rounded-2xl'
  };

  return (
    <button
      ref={ref}
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        loading && 'cursor-wait',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;

