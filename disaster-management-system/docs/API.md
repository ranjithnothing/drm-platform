# API Documentation

Complete reference for all API endpoints in the Disaster Management System.

## Base URL
```
Production: https://disaster-management-api.onrender.com/api
Development: http://localhost:5000/api
```

## Authentication

### JWT Token
All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_token_here>
```

## Response Format

All endpoints return JSON:
```json
{
  "message": "Success message",
  "data": {}
}
```

Error responses:
```json
{
  "message": "Error message",
  "error": "Detailed error"
}
```

## Endpoints by Category

### 🔐 Authentication Routes

#### POST /auth/register
Register a new user

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210",
  "city": "Bangalore"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "userId": 1
}
```

---

#### POST /auth/login
User login

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

#### GET /auth/profile
Get logged-in user profile

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user",
    "address": "123 Main St",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560001"
  }
}
```

---

#### PUT /auth/profile
Update user profile

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "John Doe Updated",
  "phone": "9876543210",
  "address": "456 Main St",
  "city": "Bangalore",
  "state": "Karnataka",
  "pincode": "560002"
}
```

**Response:**
```json
{
  "message": "Profile updated successfully"
}
```

---

### 📋 Disaster Reports Routes

#### GET /reports/all
Get all disaster reports (Public)

**Query Parameters:**
- None (but can add filters in future)

**Response:**
```json
{
  "reports": [
    {
      "id": 1,
      "user_id": 1,
      "disaster_type_id": 1,
      "title": "Heavy Flooding",
      "description": "Area near river...",
      "latitude": "12.9716",
      "longitude": "77.5946",
      "location": "Bangalore Main Road",
      "status": "pending",
      "severity": "severe",
      "disaster_type": "Flood",
      "reporter_name": "John Doe",
      "created_at": "2024-04-07T10:30:00Z"
    }
  ]
}
```

---

#### POST /reports
Create new disaster report

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "disaster_type_id": 1,
  "title": "Heavy Flooding",
  "description": "Area near river overflowing...",
  "latitude": "12.9716",
  "longitude": "77.5946",
  "location": "Bangalore Main Road",
  "severity": "severe",
  "image_url": "https://example.com/image.jpg"
}
```

**Response:**
```json
{
  "message": "Report created successfully",
  "reportId": 5
}
```

---

#### GET /reports/my/reports
Get user's own reports

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "reports": [
    {
      "id": 5,
      "title": "Heavy Flooding",
      ...similar to /all response
    }
  ]
}
```

---

#### PUT /reports/:id
Update a report

**Headers:** `Authorization: Bearer <token>`

**URL Parameters:**
- `id` - Report ID

**Request Body:**
```json
{
  "status": "verified",
  "severity": "critical",
  "description": "Updated description"
}
```

**Response:**
```json
{
  "message": "Report updated successfully"
}
```

---

#### GET /reports/status/:status
Get reports by status

**URL Parameters:**
- `status` - pending, verified, resolved, closed

**Response:**
```json
{
  "reports": [
    {...report data}
  ]
}
```

---

### 🚨 Disaster Types Routes

#### GET /disaster-types
Get all disaster types

**Response:**
```json
{
  "types": [
    {
      "id": 1,
      "name": "Flood",
      "description": "Heavy rainfall causing water overflow",
      "preparedness_tips": "Move to higher ground..."
    },
    {
      "id": 2,
      "name": "Earthquake",
      "description": "Sudden ground movement",
      "preparedness_tips": "Drop, Cover, Hold On..."
    }
  ]
}
```

---

#### POST /disaster-types
Create new disaster type

**Headers:** `Authorization: Bearer <token>`

**Admin Required:** Yes

**Request Body:**
```json
{
  "name": "Tsunami",
  "description": "Large ocean waves",
  "preparedness_tips": "Move to higher ground..."
}
```

**Response:**
```json
{
  "message": "Disaster type created successfully",
  "typeId": 7
}
```

---

### 📞 Emergency Contacts Routes

#### GET /emergency-contacts
Get all emergency contacts

**Response:**
```json
{
  "contacts": [
    {
      "id": 1,
      "name": "City General Hospital",
      "type": "hospital",
      "phone": "1234567890",
      "email": "hospital@example.com",
      "address": "123 Medical Street",
      "city": "Bangalore",
      "latitude": "12.9716",
      "longitude": "77.5946"
    }
  ]
}
```

---

#### GET /emergency-contacts/type/:type
Get contacts by type

**URL Parameters:**
- `type` - hospital, police, fire, ambulance, shelter, relief_center

**Response:**
```json
{
  "contacts": [
    {...contact data}
  ]
}
```

---

#### GET /emergency-contacts/city/:city
Get contacts by city

**URL Parameters:**
- `city` - City name

**Response:**
```json
{
  "contacts": [
    {...contact data}
  ]
}
```

---

#### POST /emergency-contacts
Create emergency contact

**Headers:** `Authorization: Bearer <token>`

**Admin Required:** Yes

**Request Body:**
```json
{
  "name": "New Hospital",
  "type": "hospital",
  "phone": "9876543210",
  "email": "newhospital@example.com",
  "address": "789 Health Street",
  "city": "Bangalore",
  "latitude": "12.9716",
  "longitude": "77.5946"
}
```

**Response:**
```json
{
  "message": "Contact created successfully",
  "contactId": 10
}
```

---

### 📦 Resources Routes

#### GET /resources
Get all relief resources

**Response:**
```json
{
  "resources": [
    {
      "id": 1,
      "name": "Relief Camp Alpha",
      "type": "camp",
      "quantity": 500,
      "location": "Community Ground",
      "city": "Bangalore",
      "latitude": "12.9716",
      "longitude": "77.5946",
      "contact_person": "John Doe",
      "phone": "9876543210",
      "status": "active"
    }
  ]
}
```

---

#### GET /resources/city/:city
Get resources by city

**URL Parameters:**
- `city` - City name

**Response:**
```json
{
  "resources": [
    {...resource data}
  ]
}
```

---

#### GET /resources/type/:type
Get resources by type

**URL Parameters:**
- `type` - camp, food, water, medical, shelter, clothing, volunteer

**Response:**
```json
{
  "resources": [
    {...resource data}
  ]
}
```

---

#### POST /resources
Create relief resource

**Headers:** `Authorization: Bearer <token>`

**Admin Required:** Yes

**Request Body:**
```json
{
  "name": "Water Distribution Center",
  "type": "water",
  "quantity": 5000,
  "location": "City Water Center",
  "city": "Bangalore",
  "contact_person": "Jane Smith",
  "phone": "9876543211"
}
```

**Response:**
```json
{
  "message": "Resource created successfully",
  "resourceId": 10
}
```

---

#### PUT /resources/:id
Update relief resource

**Headers:** `Authorization: Bearer <token>`

**Admin Required:** Yes

**URL Parameters:**
- `id` - Resource ID

**Request Body:**
```json
{
  "quantity": 3000,
  "status": "depleted"
}
```

**Response:**
```json
{
  "message": "Resource updated successfully"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized (invalid token) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Not Found |
| 500 | Server Error |

---

## Example Requests with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass123","city":"Bangalore"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'
```

### Get All Reports
```bash
curl http://localhost:5000/api/reports/all
```

### Create Report
```bash
curl -X POST http://localhost:5000/api/reports \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"disaster_type_id":1,"title":"Flooding","description":"Heavy rain","location":"Main St"}'
```

---

## Rate Limiting

Currently: No rate limiting (add in production)

Recommended: 100 requests per minute per IP

---

## Pagination

Currently: Not implemented

Recommended format for future:
```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50
  }
}
```

---

## Versioning

**Current Version:** v1

Future updates will be v2, v3, etc.

URL format: `/api/v1/endpoint`
