import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Login from '../pages/login';
import { useAuth } from '../contexts/AuthContext';

// Mock the auth context
jest.mock('../contexts/AuthContext', () => ({
  useAuth: jest.fn(),
}));

// Mock Next.js router
const mockPush = jest.fn();
jest.mock('next/router', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

// Mock Firebase functions
jest.mock('../utils/firebase', () => ({
  loginWithGoogle: jest.fn(),
  login: jest.fn(),
  register: jest.fn(),
}));

import { loginWithGoogle, login, register } from '../utils/firebase';

describe('Login Page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ user: null });
  });

  it('renders login form by default', () => {
    render(<Login />);
    
    expect(screen.getByText('Inicia sesión')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Correo electrónico')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Contraseña')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /iniciar sesión/i })).toBeInTheDocument();
  });

  it('toggles to register form', () => {
    render(<Login />);
    
    const toggleButton = screen.getByText('¿No tienes cuenta? Regístrate aquí');
    fireEvent.click(toggleButton);
    
    expect(screen.getByText('Regístrate')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Nombre completo')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /registrarse/i })).toBeInTheDocument();
  });

  it('handles Google login', async () => {
    const user = userEvent.setup();
    loginWithGoogle.mockResolvedValue({});
    
    render(<Login />);
    
    const googleButton = screen.getByRole('button', { name: /google/i });
    await user.click(googleButton);
    
    expect(loginWithGoogle).toHaveBeenCalledTimes(1);
  });

  it('handles email login', async () => {
    const user = userEvent.setup();
    login.mockResolvedValue({});
    
    render(<Login />);
    
    await user.type(screen.getByPlaceholderText('Correo electrónico'), 'test@example.com');
    await user.type(screen.getByPlaceholderText('Contraseña'), 'password123');
    
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i });
    await user.click(loginButton);
    
    expect(login).toHaveBeenCalledWith('test@example.com', 'password123');
  });

  it('handles registration', async () => {
    const user = userEvent.setup();
    register.mockResolvedValue({});
    
    render(<Login />);
    
    // Toggle to register mode
    const toggleButton = screen.getByText('¿No tienes cuenta? Regístrate aquí');
    await user.click(toggleButton);
    
    await user.type(screen.getByPlaceholderText('Nombre completo'), 'John Doe');
    await user.type(screen.getByPlaceholderText('Correo electrónico'), 'test@example.com');
    await user.type(screen.getByPlaceholderText('Contraseña'), 'password123');
    
    const registerButton = screen.getByRole('button', { name: /registrarse/i });
    await user.click(registerButton);
    
    expect(register).toHaveBeenCalledWith('test@example.com', 'password123', 'John Doe');
  });

  it('shows error messages', async () => {
    const user = userEvent.setup();
    login.mockRejectedValue(new Error('Invalid credentials'));
    
    render(<Login />);
    
    await user.type(screen.getByPlaceholderText('Correo electrónico'), 'test@example.com');
    await user.type(screen.getByPlaceholderText('Contraseña'), 'wrongpassword');
    
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i });
    await user.click(loginButton);
    
    await waitFor(() => {
      expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
    });
  });

  it('validates required fields', async () => {
    const user = userEvent.setup();
    
    render(<Login />);
    
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i });
    await user.click(loginButton);
    
    expect(screen.getByText('Por favor completa todos los campos')).toBeInTheDocument();
  });

  it('redirects authenticated users', () => {
    useAuth.mockReturnValue({ user: { uid: '123' } });
    
    render(<Login />);
    
    expect(mockPush).toHaveBeenCalledWith('/dashboard');
  });

  it('toggles password visibility', async () => {
    const user = userEvent.setup();
    
    render(<Login />);
    
    const passwordInput = screen.getByPlaceholderText('Contraseña');
    const toggleButton = screen.getByRole('button', { name: '' }); // Eye icon button
    
    expect(passwordInput).toHaveAttribute('type', 'password');
    
    await user.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'text');
    
    await user.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
});
