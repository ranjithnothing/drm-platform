import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner, Form } from 'react-bootstrap';
import api from '../services/api';

function Resources() {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const resourceTypes = [
    { value: 'camp', label: '⛺ Relief Camp' },
    { value: 'food', label: '🍱 Food Supply' },
    { value: 'water', label: '💧 Water' },
    { value: 'medical', label: '💊 Medical' },
    { value: 'shelter', label: '🏠 Shelter' },
    { value: 'clothing', label: '👕 Clothing' },
    { value: 'volunteer', label: '👥 Volunteers' }
  ];

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await api.getResources();
        setResources(response.resources || []);
        setFilteredResources(response.resources || []);
      } catch (err) {
        console.error('Error fetching resources:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  useEffect(() => {
    let filtered = resources;

    if (selectedType) {
      filtered = filtered.filter(r => r.type === selectedType);
    }

    if (selectedCity) {
      filtered = filtered.filter(r => r.city === selectedCity);
    }

    setFilteredResources(filtered);
  }, [selectedType, selectedCity, resources]);

  const cities = [...new Set(resources.map(r => r.city))].filter(Boolean);

  const getTypeLabel = (type) => {
    const found = resourceTypes.find(rt => rt.value === type);
    return found ? found.label : type;
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'success';
      case 'inactive': return 'secondary';
      case 'depleted': return 'danger';
      default: return 'secondary';
    }
  };

  return (
    <Container className="my-5">
      <h1 className="mb-4">Relief Resources</h1>

      <Row className="mb-4">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Filter by Type</Form.Label>
            <Form.Select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
              <option value="">All Types</option>
              {resourceTypes.map((type) => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>Filter by City</Form.Label>
            <Form.Select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" role="status" />
        </div>
      ) : (
        <Row>
          {filteredResources.length > 0 ? (
            filteredResources.map((resource) => (
              <Col md={6} lg={4} key={resource.id} className="mb-4">
                <Card className="h-100">
                  <Card.Body>
                    <h5 className="card-title">{resource.name}</h5>
                    <p className="text-muted small">{getTypeLabel(resource.type)}</p>
                    
                    <div className="mb-2">
                      <p className="mb-1">
                        <strong>📍 Location:</strong> {resource.location}
                      </p>
                      <p className="mb-1">
                        <strong>🏘️ City:</strong> {resource.city}
                      </p>
                      {resource.quantity && (
                        <p className="mb-1">
                          <strong>📦 Quantity:</strong> {resource.quantity}
                        </p>
                      )}
                      <p className="mb-1">
                        <strong>👤 Contact:</strong> {resource.contact_person}
                      </p>
                      <p className="mb-1">
                        <strong>📞 Phone:</strong> <a href={`tel:${resource.phone}`}>{resource.phone}</a>
                      </p>
                    </div>
                    <span className={`badge bg-${getStatusColor(resource.status)}`}>
                      {resource.status.toUpperCase()}
                    </span>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <p className="text-center text-muted">No resources found</p>
            </Col>
          )}
        </Row>
      )}
    </Container>
  );
}

export default Resources;
