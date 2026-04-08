import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Spinner, Form } from 'react-bootstrap';
import api from '../services/api';

function Disasters() {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [disasterTypes, setDisasterTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reportsData, typesData] = await Promise.all([
          api.getAllReports(),
          api.getDisasterTypes()
        ]);

        setReports(reportsData.reports || []);
        setFilteredReports(reportsData.reports || []);
        setDisasterTypes(typesData.types || []);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    let filtered = reports;

    if (selectedType) {
      filtered = filtered.filter(r => r.disaster_type_id === parseInt(selectedType));
    }

    if (selectedStatus) {
      filtered = filtered.filter(r => r.status === selectedStatus);
    }

    setFilteredReports(filtered);
  }, [selectedType, selectedStatus, reports]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'verified': return 'success';
      case 'pending': return 'warning';
      case 'resolved': return 'info';
      case 'closed': return 'secondary';
      default: return 'secondary';
    }
  };

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'critical': return 'danger';
      case 'severe': return 'warning';
      case 'moderate': return 'info';
      case 'minor': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <Container className="my-5">
      <h1 className="mb-4">Disaster Reports</h1>

      <Row className="mb-4">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Filter by Disaster Type</Form.Label>
            <Form.Select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
              <option value="">All Types</option>
              {disasterTypes.map((type) => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>Filter by Status</Form.Label>
            <Form.Select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="verified">Verified</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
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
          {filteredReports.length > 0 ? (
            filteredReports.map((report) => (
              <Col md={6} lg={4} key={report.id} className="mb-4">
                <Card className="h-100" style={{ borderLeft: '4px solid #dc3545' }}>
                  <Card.Body>
                    <h5 className="card-title">{report.title}</h5>
                    <p className="text-muted small">{report.disaster_type}</p>
                    <p className="card-text">{report.description.substring(0, 100)}...</p>
                    <div className="mb-2">
                      <Badge bg={getStatusColor(report.status)} className="me-2">
                        {report.status.toUpperCase()}
                      </Badge>
                      <Badge bg={getSeverityColor(report.severity)}>
                        {report.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <small className="text-muted">
                      📍 {report.location || 'Location not specified'}
                    </small>
                    <br />
                    <small className="text-muted">
                      👤 {report.reporter_name}
                    </small>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <p className="text-center text-muted">No reports found</p>
            </Col>
          )}
        </Row>
      )}
    </Container>
  );
}

export default Disasters;
