import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import api from '../services/api';

function Home() {
  const [stats, setStats] = useState({
    disasterTypes: 0,
    totalReports: 0,
    emergencyContacts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [types, reports, contacts] = await Promise.all([
          api.getDisasterTypes(),
          api.getAllReports(),
          api.getEmergencyContacts()
        ]);

        setStats({
          disasterTypes: types.types?.length || 0,
          totalReports: reports.reports?.length || 0,
          emergencyContacts: contacts.contacts?.length || 0
        });
      } catch (err) {
        console.error('Error fetching stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-danger text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={8}>
              <h1 className="display-4 fw-bold">Disaster Risk & Management System</h1>
              <p className="lead">Empowering communities through information and coordination</p>
              <Link to="/report-incident" className="btn btn-light btn-lg me-3">
                Report Incident
              </Link>
              <Link to="/contacts" className="btn btn-outline-light btn-lg">
                Emergency Contacts
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Statistics Section */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5">System Overview</h2>
          {loading ? (
            <div className="text-center">
              <Spinner animation="border" role="status" />
            </div>
          ) : (
            <Row>
              <Col md={4} className="mb-3">
                <Card className="text-center h-100">
                  <Card.Body>
                    <h3 className="text-danger">{stats.disasterTypes}</h3>
                    <p>Disaster Types Tracked</p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4} className="mb-3">
                <Card className="text-center h-100">
                  <Card.Body>
                    <h3 className="text-danger">{stats.totalReports}</h3>
                    <p>Reports Filed</p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4} className="mb-3">
                <Card className="text-center h-100">
                  <Card.Body>
                    <h3 className="text-danger">{stats.emergencyContacts}</h3>
                    <p>Emergency Contacts Available</p>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <h2 className="text-center mb-5">Key Features</h2>
          <Row>
            <Col md={4} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <h5>🚨 Incident Reporting</h5>
                  <p>Report disasters with location, photos, and details for real-time coordination.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <h5>📍 Disaster Mapping</h5>
                  <p>Interactive maps showing disaster-prone areas and risk zones.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <h5>📞 Emergency Contacts</h5>
                  <p>Quick access to hospitals, police, fire, and relief services.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <h5>🏥 Resource Management</h5>
                  <p>Track relief camps, medical supplies, and volunteer availability.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <h5>⚠️ Alert System</h5>
                  <p>Receive real-time warnings and government advisories.</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card className="h-100">
                <Card.Body>
                  <h5>📚 Preparedness Guides</h5>
                  <p>Learn disaster preparedness tips for your specific region.</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Home;
