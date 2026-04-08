import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function ReportIncident() {
  const [formData, setFormData] = useState({
    disaster_type_id: '',
    title: '',
    description: '',
    location: '',
    latitude: '',
    longitude: '',
    severity: 'moderate'
  });
  const [disasterTypes, setDisasterTypes] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchDisasterTypes = async () => {
      try {
        const response = await api.getDisasterTypes();
        setDisasterTypes(response.types || []);
      } catch (err) {
        console.error('Error fetching disaster types:', err);
      }
    };

    fetchDisasterTypes();
  }, [token, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.createReport(formData, token);
      
      if (response.reportId) {
        alert('Report submitted successfully!');
        navigate('/dashboard');
      } else {
        setError(response.message || 'Report submission failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getLocation = async () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setFormData({
          ...formData,
          latitude: position.coords.latitude.toString(),
          longitude: position.coords.longitude.toString()
        });
      });
    }
  };

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <h2 className="mb-4">Report Incident</h2>
          
          {error && <Alert variant="danger">{error}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Disaster Type</Form.Label>
              <Form.Select
                name="disaster_type_id"
                value={formData.disaster_type_id}
                onChange={handleChange}
                required
              >
                <option value="">Select disaster type</option>
                {disasterTypes.map((type) => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Brief title of the incident"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Detailed description of the incident"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Location/Address"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Severity</Form.Label>
              <Form.Select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
              >
                <option value="minor">Minor</option>
                <option value="moderate">Moderate</option>
                <option value="severe">Severe</option>
                <option value="critical">Critical</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Coordinates</Form.Label>
              <Form.Text className="d-block mb-2">
                Lat: {formData.latitude} | Long: {formData.longitude}
              </Form.Text>
              <Button variant="secondary" size="sm" onClick={getLocation} type="button">
                Get Current Location
              </Button>
            </Form.Group>

            <Button variant="danger" type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Report'}
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default ReportIncident;
