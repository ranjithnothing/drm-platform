const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = {
  // Auth endpoints
  register: (data) => fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),

  login: (data) => fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),

  getProfile: (token) => fetch(`${API_BASE_URL}/auth/profile`, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(res => res.json()),

  updateProfile: (data, token) => fetch(`${API_BASE_URL}/auth/profile`, {
    method: 'PUT',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  }).then(res => res.json()),

  // Reports endpoints
  getAllReports: () => fetch(`${API_BASE_URL}/reports/all`).then(res => res.json()),

  createReport: (data, token) => fetch(`${API_BASE_URL}/reports`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  }).then(res => res.json()),

  getMyReports: (token) => fetch(`${API_BASE_URL}/reports/my/reports`, {
    headers: { 'Authorization': `Bearer ${token}` }
  }).then(res => res.json()),

  // Disaster types
  getDisasterTypes: () => fetch(`${API_BASE_URL}/disaster-types`).then(res => res.json()),

  // Emergency contacts
  getEmergencyContacts: () => fetch(`${API_BASE_URL}/emergency-contacts`).then(res => res.json()),

  getContactsByCity: (city) => fetch(`${API_BASE_URL}/emergency-contacts/city/${city}`).then(res => res.json()),

  // Resources
  getResources: () => fetch(`${API_BASE_URL}/resources`).then(res => res.json()),

  getResourcesByCity: (city) => fetch(`${API_BASE_URL}/resources/city/${city}`).then(res => res.json())
};

export default api;
