import { Component } from 'react';
import { FaExclamationTriangle } from 'react-icons/fa';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-dark text-light font-tech flex items-center justify-center p-8">
          <div className="text-center max-w-md">
            <FaExclamationTriangle className="text-accentRed text-6xl mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-accentRed mb-4">
              ¡Ups! Algo salió mal
            </h2>
            <p className="text-gray-400 mb-6">
              Ha ocurrido un error inesperado. Por favor, recarga la página o contacta al soporte.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-accentPurple text-light font-bold rounded-lg hover:bg-accentOrange transition-colors"
            >
              Recargar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

