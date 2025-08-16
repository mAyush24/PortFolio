# API Contracts & Integration Plan

## Overview
This document outlines the API contracts and integration plan for Ayush Mishra's portfolio website, including contact form email handling, admin panel for content management, and scroll animations.

## 1. Contact Form API

### Endpoint: POST /api/contact/send
**Purpose**: Handle contact form submissions and send emails to ayush2524mishra@gmail.com

**Request Body**:
```json
{
  "name": "string (required)",
  "email": "string (required, email format)",
  "subject": "string (required)",
  "message": "string (required)"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

**Mock Data Currently Used**: Form submission is simulated with toast notification
**Integration**: Replace mock setTimeout with actual email API call

## 2. Admin Authentication API

### Endpoint: POST /api/admin/login
**Purpose**: Admin authentication for content management

**Request Body**:
```json
{
  "username": "admin",
  "password": "string"
}
```

**Response**:
```json
{
  "success": true,
  "token": "jwt_token_here"
}
```

## 3. Projects Management API

### GET /api/admin/projects
**Purpose**: Get all projects for admin management
**Auth**: Required (JWT token)

### POST /api/admin/projects
**Purpose**: Create new project
**Auth**: Required

**Request Body**:
```json
{
  "title": "string",
  "description": "string",
  "technologies": ["array of strings"],
  "highlights": ["array of strings"],
  "image": "string (URL)",
  "githubUrl": "string",
  "liveUrl": "string",
  "featured": "boolean"
}
```

### PUT /api/admin/projects/:id
**Purpose**: Update existing project
**Auth**: Required

### DELETE /api/admin/projects/:id
**Purpose**: Delete project
**Auth**: Required

## 4. Experience Management API

### GET /api/admin/experience
**Purpose**: Get all experience entries for admin management
**Auth**: Required

### POST /api/admin/experience
**Purpose**: Create new experience entry
**Auth**: Required

**Request Body**:
```json
{
  "title": "string",
  "company": "string",
  "duration": "string",
  "location": "string",
  "achievements": ["array of strings"],
  "technologies": ["array of strings"]
}
```

### PUT /api/admin/experience/:id
**Purpose**: Update existing experience
**Auth**: Required

### DELETE /api/admin/experience/:id
**Purpose**: Delete experience entry
**Auth**: Required

## 5. Public Portfolio Data API

### GET /api/portfolio/data
**Purpose**: Get all portfolio data for frontend display
**Mock Data**: Currently using /frontend/src/data/mock.js
**Integration**: Replace mock import with API call

**Response**:
```json
{
  "hero": { "name": "...", "title": "...", ... },
  "about": { "title": "...", "description": "...", ... },
  "projects": [{ "id": 1, "title": "...", ... }],
  "skills": { "languages": [{ "name": "...", "level": 90 }], ... },
  "experience": [{ "id": 1, "title": "...", ... }],
  "contact": { "email": "...", "phone": "...", ... }
}
```

## 6. Frontend Integration Changes

### Contact Form (ContactForm.jsx)
- Replace mock setTimeout with actual API call to /api/contact/send
- Add proper error handling for email failures
- Keep existing form validation

### Portfolio Data Loading (Portfolio.jsx)
- Replace mock data import with API call to /api/portfolio/data
- Add loading states and error handling
- Cache data appropriately

### Admin Panel (New Components)
- Create /admin route with authentication
- Build CRUD interfaces for projects and experience
- Implement file upload for project images
- Add rich text editor for descriptions

## 7. Scroll Animations Plan

### Components to Animate:
1. **Hero Section**: Fade in from bottom with stagger
2. **About Section**: Slide in from left/right
3. **Projects**: Cards animate in sequence on scroll
4. **Skills**: Progress bars animate when visible + counters
5. **Experience**: Cards slide up with delay
6. **Contact**: Fade in from bottom

### Implementation:
- Use Intersection Observer API
- Add CSS transforms and transitions
- Staggered animations for multiple elements
- Smooth performance with `will-change` and `transform3d`

## 8. Email Service Configuration

### Option 1: Nodemailer with Gmail SMTP
- Use app-specific password for security
- Configuration in backend/.env

### Option 2: SendGrid API (Alternative)
- More reliable for production
- Better deliverability rates

**Recommended**: Start with Nodemailer, can upgrade to SendGrid later

## 9. Database Schema Updates

### Projects Collection:
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  technologies: [String],
  highlights: [String],
  image: String,
  githubUrl: String,
  liveUrl: String,
  featured: Boolean,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Experience Collection:
```javascript
{
  _id: ObjectId,
  title: String,
  company: String,
  duration: String,
  location: String,
  achievements: [String],
  technologies: [String],
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Contact Messages Collection (for admin viewing):
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  subject: String,
  message: String,
  status: String, // 'new', 'read', 'replied'
  submittedAt: Date
}
```

## 10. Security Considerations

- JWT token expiration (24 hours)
- Rate limiting on contact form (max 5 submissions per hour per IP)
- Input validation and sanitization
- CORS configuration
- Environment variables for sensitive data

## 11. Implementation Priority

1. **Phase 1**: Contact form email functionality
2. **Phase 2**: Admin authentication and basic CRUD
3. **Phase 3**: Admin panel UI with file upload
4. **Phase 4**: Scroll animations throughout site
5. **Phase 5**: Contact message management in admin

This plan ensures seamless integration while maintaining existing functionality and adding powerful new features for content management and user engagement.