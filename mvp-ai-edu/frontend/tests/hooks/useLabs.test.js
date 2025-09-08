import { renderHook, waitFor } from '@testing-library/react';
import { useLabs } from '../../hooks/useLabs';

// Mock the API service
jest.mock('../../services/api', () => ({
  apiService: {
    getLabs: jest.fn(),
  },
}));

import { apiService } from '../../services/api';

describe('useLabs Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return initial loading state', () => {
    const { result } = renderHook(() => useLabs());
    
    expect(result.current.loading).toBe(true);
    expect(result.current.labs).toEqual([]);
    expect(result.current.error).toBe(null);
  });

  it('should load labs successfully', async () => {
    const mockLabs = [
      {
        id: '1',
        title: 'Test Lab 1',
        description: 'Description 1',
        icon: 'FaFlask',
        difficulty: 'Intermedio',
        duration: '2-3 horas',
        skills: ['Python', 'Data Analysis']
      },
      {
        id: '2',
        title: 'Test Lab 2',
        description: 'Description 2',
        icon: 'FaCheckCircle',
        difficulty: 'Avanzado',
        duration: '4-5 horas',
        skills: ['Machine Learning', 'TensorFlow']
      }
    ];

    apiService.getLabs.mockResolvedValue(mockLabs);

    const { result } = renderHook(() => useLabs());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.labs).toEqual(mockLabs);
    expect(result.current.error).toBe(null);
  });

  it('should handle API errors', async () => {
    const errorMessage = 'Failed to fetch labs';
    apiService.getLabs.mockRejectedValue(new Error(errorMessage));

    const { result } = renderHook(() => useLabs());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.labs).toEqual([]);
    expect(result.current.error).toBe('Error al cargar los laboratorios');
  });

  it('should use mock data when API fails', async () => {
    apiService.getLabs.mockRejectedValue(new Error('API Error'));

    const { result } = renderHook(() => useLabs());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Should fallback to mock data
    expect(result.current.labs).toHaveLength(3);
    expect(result.current.labs[0]).toHaveProperty('id');
    expect(result.current.labs[0]).toHaveProperty('title');
    expect(result.current.labs[0]).toHaveProperty('description');
  });
});

