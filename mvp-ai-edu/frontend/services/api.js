  // Método para análisis de sentimientos Gemini
  async analyzeGeminiSentiment(file) {
    const formData = new FormData();
    formData.append('file', file);
    const endpoint = '/labs/gemini-sentiment';
    const token = this.getAuthToken();
    const config = {
      method: 'POST',
      body: formData,
      headers: {
        ...(token && { Authorization: `Bearer ${token}` })
      }
    };
    const url = `${this.baseURL}${endpoint}`;
    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new ApiError(
          errorData.error || 'Error en la petición',
          response.status,
          errorData
        );
      }
      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Error de conexión', 0, { originalError: error.message });
    }
  }
// Servicio de API para comunicación con el backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = this.getAuthToken();

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
        // Método para análisis de sentimientos Gemini
        async analyzeGeminiSentiment(file) {
          const formData = new FormData();
          formData.append('file', file);
          const endpoint = '/labs/gemini-sentiment';
          const token = this.getAuthToken();
          const config = {
            method: 'POST',
            body: formData,
            headers: {
              ...(token && { Authorization: `Bearer ${token}` })
            }
          };
          const url = `${this.baseURL}${endpoint}`;
          try {
            const response = await fetch(url, config);
            if (!response.ok) {
              const errorData = await response.json().catch(() => ({}));
              throw new ApiError(
                errorData.error || 'Error en la petición',
                response.status,
                errorData
              );
            }
            return await response.json();
          } catch (error) {
            if (error instanceof ApiError) {
              throw error;
            }
            throw new ApiError('Error de conexión', 0, { originalError: error.message });
          }
        }
      }
    }
  }

  removeAuthToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  }

  // Métodos para laboratorios
  async getLabs(filters = {}) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, value);
      }
    });
    
    const queryString = params.toString();
    const endpoint = queryString ? `/labs?${queryString}` : '/labs';
    
    return this.request(endpoint);
  }

  async getLab(labId) {
    return this.request(`/labs/${labId}`);
  }

  async getAdaptiveLabs(limit = 10) {
    // Servicio de API para comunicación con el backend
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

    class ApiError extends Error {
      constructor(message, status, data) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.data = data;
      }
    }

    class ApiService {
      constructor() {
        this.baseURL = API_BASE_URL;
      }

      async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const token = this.getAuthToken();
        const config = {
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
          },
          ...options,
        };
        try {
          const response = await fetch(url, config);
          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new ApiError(
              errorData.error || 'Error en la petición',
              response.status,
              errorData
            );
          }
          return await response.json();
        } catch (error) {
          if (error instanceof ApiError) {
            throw error;
          }
          throw new ApiError('Error de conexión', 0, { originalError: error.message });
        }
      }

      getAuthToken() {
        if (typeof window !== 'undefined') {
          return localStorage.getItem('auth_token');
        }
        return null;
      }

      setAuthToken(token) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth_token', token);
        }
      }

      removeAuthToken() {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token');
        }
      }

      // Métodos para laboratorios
      async getLabs(filters = {}) {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            params.append(key, value);
          }
        });
        const queryString = params.toString();
        const endpoint = queryString ? `/labs?${queryString}` : '/labs';
        return this.request(endpoint);
      }

      async getLab(labId) {
        return this.request(`/labs/${labId}`);
      }

      async getAdaptiveLabs(limit = 10) {
        return this.request(`/labs/adaptive/recommendations?limit=${limit}`);
      }

      async submitLab(labId, submissionData) {
        return this.request(`/labs/${labId}/submit`, {
          method: 'POST',
          body: JSON.stringify(submissionData),
        });
      }

      // Métodos para autenticación
      async getCurrentUser() {
        return this.request('/auth/me');
      }

      async updateUserProfile(profileData) {
        return this.request('/auth/me', {
          method: 'PUT',
          body: JSON.stringify(profileData),
        });
      }

      // Métodos para peer review
      async getPeerReviews(projectId) {
        return this.request(`/peer-reviews?project_id=${projectId}`);
      }

      async submitPeerReview(reviewData) {
        return this.request('/peer-reviews', {
          method: 'POST',
          body: JSON.stringify(reviewData),
        });
      }

      // Métodos para portafolio
      async getPortfolio(userId) {
        return this.request(`/portfolio/${userId}`);
      }

      async updatePortfolio(portfolioData) {
        return this.request('/portfolio', {
          method: 'PUT',
          body: JSON.stringify(portfolioData),
        });
      }

      // Método para análisis de sentimientos Gemini
      async analyzeGeminiSentiment(file) {
        const formData = new FormData();
        formData.append('file', file);
        const endpoint = '/labs/gemini-sentiment';
        const token = this.getAuthToken();
        const config = {
          method: 'POST',
          body: formData,
          headers: {
            ...(token && { Authorization: `Bearer ${token}` })
          }
        };
        const url = `${this.baseURL}${endpoint}`;
        try {
          const response = await fetch(url, config);
          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new ApiError(
              errorData.error || 'Error en la petición',
              response.status,
              errorData
            );
          }
          return await response.json();
        } catch (error) {
          if (error instanceof ApiError) {
            throw error;
          }
          throw new ApiError('Error de conexión', 0, { originalError: error.message });
        }
      }
    }

    export const apiService = new ApiService();
    export { ApiError };

