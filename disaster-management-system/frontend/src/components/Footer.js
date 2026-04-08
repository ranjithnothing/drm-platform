import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <Container>
        <Row>
          <Col md={4} className="mb-3">
            <h5>About This Project</h5>
            <p>A comprehensive platform for disaster risk management and emergency response.</p>
          </Col>
          <Col md={4} className="mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white-50">Home</a></li>
              <li><a href="/disasters" className="text-white-50">Disasters</a></li>
              <li><a href="/contacts" className="text-white-50">Emergency Contacts</a></li>
            </ul>
          </Col>
          <Col md={4} className="mb-3">
            <h5>Contact Us</h5>
            <p className="text-white-50">Email: info@disastermgmt.com</p>
            <p className="text-white-50">Phone: 1-800-DISASTER</p>
          </Col>
        </Row>
        <hr />
        <Row>
          <Col className="text-center text-white-50">
            <p>&copy; 2024 Disaster Management System. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
