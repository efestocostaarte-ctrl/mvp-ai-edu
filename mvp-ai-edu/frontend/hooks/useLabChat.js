import { useState, useCallback } from 'react';

export const useLabChat = (labId) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (message) => {
    if (!message.trim()) return;

    const userMessage = { sender: 'user', text: message, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);
    setError(null);

    try {
      // Simular respuesta de IA hasta que el backend esté listo
      const aiResponse = {
        sender: 'ai',
        text: `Entiendo tu pregunta sobre "${message}". Te ayudo con una explicación detallada y sugerencias para avanzar en el laboratorio.`,
        timestamp: new Date()
      };

      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessages(prev => [...prev, aiResponse]);
    } catch (err) {
      setError('Error al enviar mensaje');
      console.error('Error sending message:', err);
    } finally {
      setLoading(false);
    }
  }, [labId]);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    loading,
    error,
    sendMessage,
    clearMessages
  };
};

