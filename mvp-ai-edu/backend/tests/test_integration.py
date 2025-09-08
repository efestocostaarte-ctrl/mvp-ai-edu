import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

@pytest.mark.integration
class TestIntegration:
    def test_health_check(self):
        """Test health check endpoint"""
        response = client.get("/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert "version" in data

    def test_ping_endpoint(self):
        """Test ping endpoint"""
        response = client.get("/ping")
        assert response.status_code == 200
        data = response.json()
        assert data["message"] == "pong"

    def test_cors_headers(self):
        """Test CORS headers are present"""
        response = client.options("/")
        assert response.status_code == 200
        assert "access-control-allow-origin" in response.headers

    def test_api_docs_accessible(self):
        """Test API documentation is accessible"""
        response = client.get("/docs")
        assert response.status_code == 200

    def test_redoc_accessible(self):
        """Test ReDoc documentation is accessible"""
        response = client.get("/redoc")
        assert response.status_code == 200

@pytest.mark.integration
class TestAuthIntegration:
    def test_auth_endpoints_exist(self):
        """Test auth endpoints are registered"""
        response = client.get("/api/v1/auth/me")
        # Should return 401 for unauthenticated request
        assert response.status_code == 401

    def test_lab_endpoints_exist(self):
        """Test lab endpoints are registered"""
        response = client.get("/api/v1/labs/")
        # Should return 200 even without auth for public labs
        assert response.status_code == 200

    def test_peer_review_endpoints_exist(self):
        """Test peer review endpoints are registered"""
        response = client.get("/api/v1/peer-reviews/")
        # Should return 401 for unauthenticated request
        assert response.status_code == 401

@pytest.mark.integration
class TestErrorHandling:
    def test_404_error(self):
        """Test 404 error handling"""
        response = client.get("/nonexistent-endpoint")
        assert response.status_code == 404

    def test_405_method_not_allowed(self):
        """Test 405 error handling"""
        response = client.post("/ping")
        assert response.status_code == 405

    def test_error_response_format(self):
        """Test error response format"""
        response = client.get("/nonexistent-endpoint")
        data = response.json()
        assert "error" in data
        assert "status_code" in data
        assert "path" in data

