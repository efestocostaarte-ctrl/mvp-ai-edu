"""
Pruebas automáticas para endpoints de peer-review y lógica adaptativa
"""
from fastapi.testclient import TestClient
from app.main import app

def test_submit_peer_review():
    client = TestClient(app)
    payload = {
        "projectId": "test_project",
        "reviewerUid": "user_123",
        "feedback": "Buen trabajo, pero puedes mejorar la limpieza de datos."
    }
    response = client.post("/peer/review", json=payload)
    assert response.status_code == 200
    assert response.json()["success"] is True

def test_assign_projects_for_review():
    client = TestClient(app)
    payload = {
        "userUid": "user_123",
        "interests": ["BI", "Python"],
        "level": "Practicante",
        "maxProjects": 2
    }
    response = client.post("/peer/assign", json=payload)
    assert response.status_code == 200
    assert "assignedProjects" in response.json()

def test_adaptive_route():
    client = TestClient(app)
    payload = {
        "userUid": "user_123",
        "lastLabResult": "excelente",
        "lastPeerReviewScore": 4.8,
        "currentLevel": "Practicante"
    }
    response = client.post("/peer/next-route", json=payload)
    assert response.status_code == 200
    assert "route" in response.json()
