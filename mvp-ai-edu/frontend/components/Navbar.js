import Link from "next/link";
import { useState, useEffect } from "react";
import { FaRobot, FaFlask, FaUserGraduate, FaSignInAlt, FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";
import Button from "./common/Button";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Inicio", icon: FaRobot },
    { href: "/lab", label: "Laboratorio", icon: FaFlask },
    { href: "/dashboard", label: "Dashboard", icon: FaUserGraduate, requiresAuth: true },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-dark/90 backdrop-blur-lg shadow-lg' 
          : 'bg-dark/70 backdrop-blur-lg'
      }`} 
      role="navigation" 
      aria-label="Navegación principal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-accentPurple text-xl sm:text-2xl font-bold tracking-widest drop-shadow-glowPurple hover:animate-pulse transition-all">
            <FaRobot className="text-2xl sm:text-3xl" />
            <span className="hidden sm:block">MVP IA Edu</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              if (item.requiresAuth && !isAuthenticated) return null;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-light font-semibold transition-all duration-200 hover:bg-accentPurple hover:text-dark hover:shadow-glowPurple focus:outline-none focus:ring-2 focus:ring-accentPurple"
                  role="menuitem"
                >
                  <Icon className="text-lg" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-accentGreen font-tech">
                  {user?.displayName || user?.email}
                </span>
                <Button variant="secondary" size="sm">
                  Perfil
                </Button>
              </div>
            ) : (
              <Link href="/login">
                <Button variant="primary" size="sm">
                  <FaSignInAlt className="mr-2" />
                  Login
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-light hover:bg-accentPurple transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Abrir menú"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-accentPurple/30">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                if (item.requiresAuth && !isAuthenticated) return null;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-light font-semibold transition-all duration-200 hover:bg-accentPurple hover:text-dark"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="text-lg" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-accentPurple/30">
                {isAuthenticated ? (
                  <div className="px-4 py-2 text-accentGreen font-tech">
                    {user?.displayName || user?.email}
                  </div>
                ) : (
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="primary" size="sm" className="w-full">
                      <FaSignInAlt className="mr-2" />
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
