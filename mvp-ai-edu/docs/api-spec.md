# API Specification - MVP AI Edu

## Base URL
- **Development**: `http://localhost:8000`
- **Production**: `https://api.mvp-ai-edu.com`

## Authentication
All protected endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Health Check
- **GET** `/ping` - Simple ping endpoint
- **GET** `/health` - Detailed health check

### Authentication (`/api/v1/auth`)

#### Register User
- **POST** `/api/v1/auth/register`
- **Body**: `UserCreate`
- **Response**: `UserResponse`

#### Get Current User
- **GET** `/api/v1/auth/me`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `UserResponse`

#### Update User Profile
- **PUT** `/api/v1/auth/me`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `UserUpdate`
- **Response**: `UserResponse`

#### Delete User
- **DELETE** `/api/v1/auth/me`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `204 No Content`

### Laboratories (`/api/v1/labs`)

#### Get Labs
- **GET** `/api/v1/labs/`
- **Query Parameters**:
  - `difficulty` (optional): Filter by difficulty level
  - `skills` (optional): Comma-separated list of skills
  - `limit` (optional): Number of results (default: 20)
  - `offset` (optional): Number of results to skip (default: 0)
- **Response**: `List[LabResponse]`

#### Get Lab by ID
- **GET** `/api/v1/labs/{lab_id}`
- **Response**: `LabResponse`

#### Create Lab
- **POST** `/api/v1/labs/`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `LabCreate`
- **Response**: `LabResponse`

#### Update Lab
- **PUT** `/api/v1/labs/{lab_id}`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `LabUpdate`
- **Response**: `LabResponse`

#### Delete Lab
- **DELETE** `/api/v1/labs/{lab_id}`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `204 No Content`

#### Submit Lab
- **POST** `/api/v1/labs/{lab_id}/submit`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `LabSubmission`
- **Response**: `LabSubmissionResponse`

#### Get Lab Submissions
- **GET** `/api/v1/labs/{lab_id}/submissions`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `List[LabSubmissionResponse]`

#### Get Adaptive Recommendations
- **GET** `/api/v1/labs/adaptive/recommendations`
- **Headers**: `Authorization: Bearer <token>`
- **Query Parameters**:
  - `limit` (optional): Number of recommendations (default: 10)
- **Response**: `List[LabResponse]`

#### Get Lab Hint
- **POST** `/api/v1/labs/{lab_id}/hint`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{"question": "string"}`
- **Response**: `{"hint": "string"}`

#### Get Adaptive Content
- **GET** `/api/v1/labs/{lab_id}/adaptive-content`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `AdaptiveContent`

#### Analyze Submission
- **POST** `/api/v1/labs/{lab_id}/analyze-submission`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `SubmissionData`
- **Response**: `AnalysisResult`

#### Get Lab Analytics
- **GET** `/api/v1/labs/{lab_id}/analytics`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `LabAnalytics`

### Peer Reviews (`/api/v1/peer-reviews`)

#### Create Peer Review
- **POST** `/api/v1/peer-reviews/`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `PeerReviewCreate`
- **Response**: `PeerReviewResponse`

#### Get Peer Reviews
- **GET** `/api/v1/peer-reviews/`
- **Headers**: `Authorization: Bearer <token>`
- **Query Parameters**:
  - `project_id` (optional): Filter by project
  - `reviewer_id` (optional): Filter by reviewer
- **Response**: `List[PeerReviewResponse]`

#### Update Peer Review
- **PUT** `/api/v1/peer-reviews/{review_id}`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `PeerReviewUpdate`
- **Response**: `PeerReviewResponse`

#### Assign Review
- **POST** `/api/v1/peer-reviews/assign`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `{"project_id": "string", "reviewee_id": "string", "criteria": []}`
- **Response**: `ReviewAssignment`

#### Get Review Assignments
- **GET** `/api/v1/peer-reviews/assignments`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `List[ReviewAssignment]`

#### Get Review Stats
- **GET** `/api/v1/peer-reviews/stats`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `ReviewStats`

#### Get Project for Review
- **GET** `/api/v1/peer-reviews/project-for-review`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `ProjectForReview`

#### Submit Review Feedback
- **POST** `/api/v1/peer-reviews/submit-feedback/{assignment_id}`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `FeedbackData`
- **Response**: `{"message": "string"}`

#### Get Review Guidance
- **POST** `/api/v1/peer-reviews/guidance`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: `ProjectData`
- **Response**: `ReviewGuidance`

## Data Models

### User Models
```typescript
interface UserProfile {
  uid: string;
  email: string;
  display_name?: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  skills: string[];
  bio?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

interface UserCreate {
  email: string;
  display_name?: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  skills: string[];
}

interface UserUpdate {
  display_name?: string;
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  skills?: string[];
  bio?: string;
  avatar_url?: string;
}
```

### Lab Models
```typescript
interface LabResponse {
  id: string;
  title: string;
  description: string;
  difficulty: 'basic' | 'intermediate' | 'advanced' | 'all_levels';
  duration: string;
  skills: string[];
  steps: LabStep[];
  resources: LabResource[];
  prerequisites: string[];
  learning_objectives: string[];
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
  created_by: string;
}

interface LabStep {
  title: string;
  description: string;
  order: number;
  resources: LabResource[];
}

interface LabResource {
  title: string;
  url: string;
  type: string;
}

interface LabSubmission {
  lab_id: string;
  user_id: string;
  submission_data: Record<string, any>;
  files: string[];
  notes?: string;
}
```

### Peer Review Models
```typescript
interface PeerReviewResponse {
  id: string;
  project_id: string;
  reviewer_id: string;
  reviewee_id: string;
  scores: ReviewScore[];
  overall_feedback: string;
  suggestions: string[];
  strengths: string[];
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
  completed_at?: string;
}

interface ReviewScore {
  criteria: string;
  score: number; // 0-10
  feedback: string;
}

interface ReviewAssignment {
  id: string;
  project_id: string;
  reviewee_id: string;
  reviewer_id: string;
  criteria: ReviewCriteria[];
  due_date: string;
  priority: number; // 1-5
}

interface ReviewCriteria {
  name: string;
  weight: number; // 0-1
  description: string;
}
```

## Error Responses

All error responses follow this format:
```json
{
  "error": "Error message",
  "status_code": 400,
  "path": "/api/v1/endpoint"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `204` - No Content
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Internal Server Error

## Rate Limiting
- **General**: 100 requests per minute per IP
- **Authentication**: 10 requests per minute per IP
- **AI Endpoints**: 20 requests per minute per user

## Examples

### Register a new user
```bash
curl -X POST "http://localhost:8000/api/v1/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "display_name": "John Doe",
    "level": "beginner",
    "skills": ["Python", "JavaScript"]
  }'
```

### Get labs with filters
```bash
curl -X GET "http://localhost:8000/api/v1/labs/?difficulty=intermediate&skills=Python,AI&limit=10" \
  -H "Authorization: Bearer <your-token>"
```

### Submit a lab
```bash
curl -X POST "http://localhost:8000/api/v1/labs/lab123/submit" \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "submission_data": {
      "code": "print(\"Hello World\")",
      "explanation": "Simple Python program"
    },
    "files": ["https://example.com/file.py"],
    "notes": "First attempt"
  }'
```