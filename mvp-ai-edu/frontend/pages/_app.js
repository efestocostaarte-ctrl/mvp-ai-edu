import '../styles/tailwind.css';
import { AuthProvider } from '../contexts/AuthContext';
import ErrorBoundary from '../components/common/ErrorBoundary';
import AnimatedBackground from '../components/common/AnimatedBackground';
import Toast from '../components/common/Toast';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

function MyApp({ Component, pageProps }) {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <div className="relative min-h-screen bg-dark text-light font-tech overflow-hidden">
          <Navbar />
          <AnimatedBackground />
          <main className="pt-16 animate-fade-in" role="main">
            <Component {...pageProps} />
          </main>
          <Footer />
          <Toast />
        </div>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default MyApp;
