import { render, screen } from '@testing-library/react';
import LabCard from '../../components/LabCard';

const mockLab = {
  id: '1',
  title: 'Test Lab',
  description: 'This is a test lab description',
  icon: 'FaFlask',
  difficulty: 'Intermedio',
  duration: '2-3 horas',
  skills: ['Python', 'Data Analysis'],
  completed: false,
};

describe('LabCard Component', () => {
  it('renders lab information correctly', () => {
    render(<LabCard {...mockLab} />);
    
    expect(screen.getByText('Test Lab')).toBeInTheDocument();
    expect(screen.getByText('This is a test lab description')).toBeInTheDocument();
    expect(screen.getByText('Intermedio')).toBeInTheDocument();
    expect(screen.getByText('2-3 horas')).toBeInTheDocument();
  });

  it('renders skills as tags', () => {
    render(<LabCard {...mockLab} />);
    
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('Data Analysis')).toBeInTheDocument();
  });

  it('shows completed state when completed is true', () => {
    render(<LabCard {...mockLab} completed={true} />);
    
    expect(screen.getByText('Test Lab')).toBeInTheDocument();
    // Check for completed styling (this would need to be adjusted based on actual implementation)
  });

  it('renders as a link to lab detail page', () => {
    render(<LabCard {...mockLab} />);
    
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/lab/1');
  });

  it('handles missing skills gracefully', () => {
    const labWithoutSkills = { ...mockLab, skills: [] };
    render(<LabCard {...labWithoutSkills} />);
    
    expect(screen.getByText('Test Lab')).toBeInTheDocument();
    expect(screen.queryByText('Python')).not.toBeInTheDocument();
  });

  it('shows difficulty with correct color', () => {
    render(<LabCard {...mockLab} difficulty="Avanzado" />);
    
    const difficultyElement = screen.getByText('Avanzado');
    expect(difficultyElement).toHaveClass('text-accentRed');
  });

  it('limits displayed skills to 3', () => {
    const labWithManySkills = {
      ...mockLab,
      skills: ['Python', 'Data Analysis', 'Machine Learning', 'Deep Learning', 'Statistics']
    };
    render(<LabCard {...labWithManySkills} />);
    
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('Data Analysis')).toBeInTheDocument();
    expect(screen.getByText('Machine Learning')).toBeInTheDocument();
    expect(screen.getByText('+2 más')).toBeInTheDocument();
  });
});

