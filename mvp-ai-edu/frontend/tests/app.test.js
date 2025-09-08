import { render, screen } from '@testing-library/react';
import MyApp from '../pages/_app';

// Mock Navbar y Footer para test
jest.mock('../components/Navbar', () => () => <nav>Navbar</nav>);
jest.mock('../components/Footer', () => () => <footer>Footer</footer>);

describe('MyApp', () => {
  it('renderiza el layout principal y el componente', () => {
    const TestComponent = () => <div>Contenido de prueba</div>;
    render(<MyApp Component={TestComponent} pageProps={{}} />);
    expect(screen.getByText('Navbar')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
    expect(screen.getByText('Contenido de prueba')).toBeInTheDocument();
  });

  it('aplica clases de Tailwind y estructura visual', () => {
    const TestComponent = () => <div className="text-light bg-dark font-tech">Visual Test</div>;
    render(<MyApp Component={TestComponent} pageProps={{}} />);
    const main = screen.getByRole('main');
    expect(main).toHaveClass('pt-24', 'animate-fade-in');
    expect(screen.getByText('Visual Test')).toHaveClass('text-light', 'bg-dark', 'font-tech');
  });

  it('muestra correctamente el fondo animado', () => {
    const TestComponent = () => <div />;
    render(<MyApp Component={TestComponent} pageProps={{}} />);
    expect(screen.getByTestId('animated-bg')).toBeInTheDocument();
  });
});
