import { memo } from 'react';

const AnimatedBackground = memo(() => (
  <div 
    data-testid="animated-bg" 
    className="fixed inset-0 -z-10 w-full h-full animate-gradient bg-gradient-to-br from-accentPurple via-accentOrange to-accentRed opacity-60 blur-2xl"
    aria-hidden="true"
  />
));

AnimatedBackground.displayName = 'AnimatedBackground';

export default AnimatedBackground;

