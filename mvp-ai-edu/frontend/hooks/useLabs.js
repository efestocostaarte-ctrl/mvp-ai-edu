import { useState, useEffect } from 'react';

export const useLabs = () => {
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLabs = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Simular datos hasta que el backend esté listo
        const mockLabs = [
          {
            id: '1',
            title: 'Análisis de Datos con Python',
            description: 'Aprende a analizar datasets reales usando pandas, numpy y matplotlib',
            icon: 'FaFlask',
            difficulty: 'Intermedio',
            duration: '2-3 horas',
            skills: ['Python', 'Pandas', 'Data Visualization']
          },
          {
            id: '2',
            title: 'Machine Learning Básico',
            description: 'Implementa tu primer modelo de ML usando scikit-learn',
            icon: 'FaCheckCircle',
            difficulty: 'Avanzado',
            duration: '4-5 horas',
            skills: ['Machine Learning', 'Scikit-learn', 'Model Evaluation']
          },
          {
            id: '3',
            title: 'Peer Review Colaborativo',
            description: 'Revisa proyectos de otros estudiantes y recibe feedback',
            icon: 'FaUsers',
            difficulty: 'Todos los niveles',
            duration: '1-2 horas',
            skills: ['Collaboration', 'Code Review', 'Feedback']
          }
        ];
        
        setLabs(mockLabs);
      } catch (err) {
        setError('Error al cargar los laboratorios');
        console.error('Error fetching labs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLabs();
  }, []);

  return { labs, loading, error };
};

