import { useState } from "react";
import { useRouter } from "next/router";
import { FaGoogle, FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { loginWithGoogle, login, register } from "../utils/firebase";
import { useAuth } from "../contexts/AuthContext";
import Button from "../components/common/Button";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { cn } from "../utils/cn";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const { user } = useAuth();
  const router = useRouter();

  // Redirigir si ya está autenticado
  if (user) {
    router.push('/dashboard');
    return null;
  }

  const handleLoginGoogle = async () => {
    try {
      setLoading(true);
      setError("");
      await loginWithGoogle();
      router.push('/dashboard');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Por favor completa todos los campos");
      return;
    }

    try {
      setLoading(true);
      setError("");
      
      if (isLogin) {
        await login(email, password);
      } else {
        if (!displayName) {
          setError("El nombre es requerido para registrarse");
          return;
        }
        await register(email, password, displayName);
      }
      
      router.push('/dashboard');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-dark text-light font-tech">
        <LoadingSpinner size="lg" text="Procesando..." />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-dark text-light font-tech p-4">
      <div className="bg-dark/80 rounded-xl p-8 shadow-neumorph border border-accentPurple w-full max-w-md flex flex-col items-center animate-fade-in">
        <h2 className="text-3xl font-bold text-accentPurple mb-6">
          {isLogin ? "Inicia sesión" : "Regístrate"}
        </h2>
        
        {/* Error Message */}
        {error && (
          <div className="w-full mb-4 p-3 bg-accentRed/20 border border-accentRed/50 rounded-lg text-accentRed text-sm">
            {error}
          </div>
        )}

        {/* Google Login */}
        <Button
          variant="secondary"
          size="lg"
          onClick={handleLoginGoogle}
          disabled={loading}
          className="w-full mb-6"
        >
          <FaGoogle className="text-2xl mr-3" />
          {isLogin ? "Iniciar sesión" : "Registrarse"} con Google
        </Button>

        {/* Divider */}
        <div className="w-full flex items-center mb-6">
          <div className="flex-1 h-px bg-gray-600"></div>
          <span className="px-4 text-gray-400 text-sm">o</span>
          <div className="flex-1 h-px bg-gray-600"></div>
        </div>

        {/* Email/Password Form */}
        <form className="w-full flex flex-col gap-4" onSubmit={handleEmailAuth}>
          {/* Display Name (solo para registro) */}
          {!isLogin && (
            <div className="flex items-center gap-2 bg-dark/60 rounded-lg px-4 py-3 border border-accentPurple/30 focus-within:border-accentPurple transition-colors">
              <FaUser className="text-accentPurple text-lg" />
              <input
                type="text"
                value={displayName}
                onChange={e => setDisplayName(e.target.value)}
                className="bg-transparent text-light w-full outline-none placeholder-gray-400"
                placeholder="Nombre completo"
                required={!isLogin}
              />
            </div>
          )}

          {/* Email */}
          <div className="flex items-center gap-2 bg-dark/60 rounded-lg px-4 py-3 border border-accentPurple/30 focus-within:border-accentPurple transition-colors">
            <FaUser className="text-accentPurple text-lg" />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="bg-transparent text-light w-full outline-none placeholder-gray-400"
              placeholder="Correo electrónico"
              required
            />
          </div>

          {/* Password */}
          <div className="flex items-center gap-2 bg-dark/60 rounded-lg px-4 py-3 border border-accentPurple/30 focus-within:border-accentPurple transition-colors">
            <FaLock className="text-accentPurple text-lg" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="bg-transparent text-light w-full outline-none placeholder-gray-400"
              placeholder="Contraseña"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-gray-400 hover:text-accentPurple transition-colors"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            disabled={loading}
            className="w-full"
          >
            {isLogin ? "Iniciar sesión" : "Registrarse"}
          </Button>
        </form>

        {/* Toggle Login/Register */}
        <button
          onClick={() => {
            setIsLogin(!isLogin);
            setError("");
          }}
          className="mt-6 text-accentOrange font-bold hover:underline transition-colors"
        >
          {isLogin 
            ? "¿No tienes cuenta? Regístrate aquí" 
            : "¿Ya tienes cuenta? Inicia sesión aquí"
          }
        </button>
      </div>
    </div>
  );
}
