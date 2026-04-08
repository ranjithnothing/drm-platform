import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner, Tabs, Tab } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [myReports, setMyReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }

        const reportsData = await api.getMyReports(token);
        setMyReports(reportsData.reports || []);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token, navigate]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'verified': return 'success';
      case 'pending': return 'warning';
      case 'resolved': return 'info';
      case 'closed': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <Container className="my-5">
      <h1 className="mb-4">Dashboard</h1>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" role="status" />
        </div>
      ) : (
        <>
          {user && (
            <Row className="mb-4">
              <Col md={8}>
                <Card>
                  <Card.Body>
                    <h5>Welcome, {user.name}!</h5>
                    <p className="text-muted">Email: {user.email}</p>
                    <p className="text-muted">Role: {user.role}</p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4}>
                <Card>
                  <Card.Body className="text-center">
                    <h3>{myReports.length}</h3>
                    <p>Reports Filed</p>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}

          <Row>
            <Col>
              <Card>
                <Card.Header>
                  <Card.Title>My Reports</Card.Title>
                </Card.Header>
                <Card.Body>
                  {myReports.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table">
                        <thead>
                          <tr>
                            <th>Title</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {myReports.map((report) => (
                            <tr key={report.id}>
                              <td>{report.title}</td>
                              <td>{report.disaster_type}</td>
                              <td>
                                <span className={`badge bg-${getStatusColor(report.status)}`}>
                                  {report.status}
                                </span>
                              </td>
                              <td>{new Date(report.created_at).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-muted">No reports filed yet</p>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
}

export default Dashboard;
