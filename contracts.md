# Backend Integration Contracts - Amit Lulla Portfolio

## Overview
This document outlines the API contracts and integration strategy for connecting the Spider-Man themed portfolio frontend with a MongoDB-backed FastAPI backend.

## Current Mock Data Location
`/app/frontend/src/mock.js` contains all mock data that will be replaced with backend API calls.

## Data Models

### 1. PersonalInfo Model
```python
{
    "name": str,
    "title": str,
    "tagline": str,
    "bio": str,
    "email": str,
    "github": str,
    "linkedin": str,
    "phone": str,
    "location": str
}
```

### 2. Skills Model
```python
{
    "id": str,
    "name": str,
    "level": int (0-100),
    "icon": str,  # Lucide icon name
    "category": str  # "AI", "Backend", "Tools", etc.
}
```

### 3. Projects Model
```python
{
    "id": str,
    "title": str,
    "description": str,
    "technologies": [str],
    "image": str (URL),
    "category": str,
    "aiGenerated": bool,
    "github": str (optional),
    "demo": str (optional),
    "order": int
}
```

### 4. Certificates Model
```python
{
    "id": str,
    "title": str,
    "issuer": str,
    "date": str,
    "image": str (URL),
    "credentialUrl": str
}
```

### 5. Experience Model
```python
{
    "id": str,
    "title": str,
    "company": str,
    "period": str,
    "description": str,
    "skills": [str],
    "order": int
}
```

### 6. Education Model
```python
{
    "id": str,
    "degree": str,
    "school": str,
    "year": str,
    "focus": str
}
```

## API Endpoints

### GET Endpoints (Public)
- `GET /api/personal-info` - Fetch personal information
- `GET /api/skills` - Fetch all skills
- `GET /api/projects` - Fetch all projects
- `GET /api/certificates` - Fetch all certificates
- `GET /api/experience` - Fetch all work experience
- `GET /api/education` - Fetch education details

### POST/PUT Endpoints (Admin - Optional for MVP)
- `POST /api/projects` - Add new project
- `PUT /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project
- Similar CRUD for other collections

## Frontend Integration Strategy

### Step 1: Create API Service Layer
Create `/app/frontend/src/services/api.js`:
```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_BACKEND_URL + '/api'
});

export const getPersonalInfo = () => API.get('/personal-info');
export const getSkills = () => API.get('/skills');
export const getProjects = () => API.get('/projects');
// ... etc
```

### Step 2: Replace Mock Data Imports
In each component:
- Remove `import { data } from '../mock.js'`
- Add `import { getData } from '../services/api'`
- Use `useEffect` to fetch data on component mount
- Add loading and error states

### Step 3: Update Components
Components to update:
- `HeroSection.jsx` - fetch personal info
- `AboutSection.jsx` - fetch personal info
- `SkillsSection.jsx` - fetch skills
- `ProjectsSection.jsx` - fetch projects
- `CertificatesSection.jsx` - fetch certificates
- `ResumeSection.jsx` - fetch experience & education
- `Footer.jsx` - fetch personal info

## Backend Implementation Tasks

### Phase 1: Setup & Models
1. Create MongoDB collections for each model
2. Define Pydantic models in `/app/backend/models/`
3. Seed initial data from mock.js

### Phase 2: API Routes
1. Create route handlers in `/app/backend/routes/`
2. Implement GET endpoints for all data
3. Add CORS configuration
4. Test with curl/Postman

### Phase 3: Frontend Integration
1. Create API service layer
2. Update components to use API
3. Add loading states
4. Add error handling
5. Remove mock.js dependency

## Database Seeding

Initial data to seed from mock.js:
- 1 personal info document
- 12 skills documents
- 6 projects documents
- 4 certificates documents
- 2 experience documents
- 1 education document

## Testing Checklist

### Backend Testing
- [ ] All GET endpoints return correct data
- [ ] CORS is properly configured
- [ ] MongoDB connection is stable
- [ ] Error handling works correctly

### Frontend Testing
- [ ] All sections load data from API
- [ ] Loading states display correctly
- [ ] Error states handle API failures
- [ ] No console errors
- [ ] Resume PDF download still works

## Notes
- Keep the Spider-Man theme intact during integration
- Maintain all animations and visual effects
- Ensure responsive design works after integration
- Add proper loading skeletons for better UX
