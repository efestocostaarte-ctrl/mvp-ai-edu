import { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';

const Toast = () => {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#1a1a1a',
          color: '#fff',
          border: '1px solid #8E2DE2',
          borderRadius: '12px',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '14px',
          padding: '16px',
          boxShadow: '0 0 20px rgba(142, 45, 226, 0.3)',
        },
        success: {
          iconTheme: {
            primary: '#00FFB2',
            secondary: '#1a1a1a',
          },
        },
        error: {
          iconTheme: {
            primary: '#FF4C4C',
            secondary: '#1a1a1a',
          },
        },
        loading: {
          iconTheme: {
            primary: '#8E2DE2',
            secondary: '#1a1a1a',
          },
        },
      }}
    />
  );
};

export default Toast;

