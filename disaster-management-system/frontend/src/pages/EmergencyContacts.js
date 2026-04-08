import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Form, Spinner } from 'react-bootstrap';
import api from '../services/api';

function EmergencyContacts() {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const contactTypes = [
    { value: 'hospital', label: '🏥 Hospital' },
    { value: 'police', label: '👮 Police' },
    { value: 'fire', label: '🚒 Fire Department' },
    { value: 'ambulance', label: '🚑 Ambulance' },
    { value: 'shelter', label: '🏠 Shelter' },
    { value: 'relief_center', label: '🎯 Relief Center' }
  ];

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await api.getEmergencyContacts();
        setContacts(response.contacts || []);
        setFilteredContacts(response.contacts || []);
      } catch (err) {
        console.error('Error fetching contacts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  useEffect(() => {
    let filtered = contacts;

    if (selectedType) {
      filtered = filtered.filter(c => c.type === selectedType);
    }

    if (selectedCity) {
      filtered = filtered.filter(c => c.city === selectedCity);
    }

    setFilteredContacts(filtered);
  }, [selectedType, selectedCity, contacts]);

  const cities = [...new Set(contacts.map(c => c.city))].filter(Boolean);

  const getTypeLabel = (type) => {
    const found = contactTypes.find(ct => ct.value === type);
    return found ? found.label : type;
  };

  return (
    <Container className="my-5">
      <h1 className="mb-4">Emergency Contacts</h1>

      <Row className="mb-4">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Filter by Type</Form.Label>
            <Form.Select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
              <option value="">All Types</option>
              {contactTypes.map((type) => (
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
          {filteredContacts.length > 0 ? (
            filteredContacts.map((contact) => (
              <Col md={6} lg={4} key={contact.id} className="mb-4">
                <Card className="h-100">
                  <Card.Body>
                    <h5 className="card-title">{getTypeLabel(contact.type)}</h5>
                    <h6 className="card-subtitle mb-2 text-muted">{contact.name}</h6>
                    
                    <div className="mb-2">
                      <p className="mb-1">
                        <strong>📞 Phone:</strong> <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                      </p>
                      {contact.email && (
                        <p className="mb-1">
                          <strong>📧 Email:</strong> <a href={`mailto:${contact.email}`}>{contact.email}</a>
                        </p>
                      )}
                      {contact.address && (
                        <p className="mb-1">
                          <strong>📍 Address:</strong> {contact.address}
                        </p>
                      )}
                      <p className="mb-1">
                        <strong>🏘️ City:</strong> {contact.city}
                      </p>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <p className="text-center text-muted">No contacts found</p>
            </Col>
          )}
        </Row>
      )}
    </Container>
  );
}

export default EmergencyContacts;
