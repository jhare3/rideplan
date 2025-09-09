import type { NextPage } from 'next';
import Layout from '../components/Layout';
import UsageTable, { UsageEvent } from '../components/UsageTable';
import { useState } from 'react';
import { calculateFairness } from '../lib/fairnessCalc';
import { Card, Row, Col, Form, Button } from 'react-bootstrap';

const Usage: NextPage = () => {
  const [events, setEvents] = useState<UsageEvent[]>([]);
  const [day, setDay] = useState('');
  const [owner, setOwner] = useState('');
  const [mode, setMode] = useState<'Car' | 'Bike' | 'Ride'>('Car');

  const handleAddUsage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!day || !owner || !mode) return;
    setEvents((prev) => [...prev, { day, owner, mode }]);
    setDay('');
    setOwner('');
    setMode('Car');
  };

  const fairness = calculateFairness(events);

  return (
    <Layout>
      <h1 className="mb-4 text-center">Usage Tracker</h1>

      {/* Add Usage Form */}
      <Card className="mb-3 p-3">
        <Form onSubmit={handleAddUsage}>
          <Row className="mb-2">
            <Col xs={12} md={4} className="mb-2 mb-md-0">
              <Form.Select value={day} onChange={(e) => setDay(e.target.value)} required>
                <option value="">Select Day</option>
                <option>Monday</option>
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
                <option>Saturday</option>
                <option>Sunday</option>
              </Form.Select>
            </Col>
            <Col xs={12} md={4} className="mb-2 mb-md-0">
                <Form.Select value={owner} onChange={(e) => setOwner(e.target.value)} required>
                    <option value="">Select Owner</option>
                    <option>James</option>
                    <option>Sophie</option>
                </Form.Select>
            </Col>

            <Col xs={12} md={4}>
              <Form.Select value={mode} onChange={(e) => setMode(e.target.value as any)} required>
                <option value="Car">Car</option>
                <option value="Bike">Bike</option>
                <option value="Ride">Ride</option>
              </Form.Select>
            </Col>
          </Row>

          <Button type="submit" className="w-100 mt-3">
            Add Usage
          </Button>
        </Form>
      </Card>

      {/* Usage Table */}
      <Card className="mb-3 p-3">
        <Card.Body>
          <Card.Title>Logged Usage</Card.Title>
          <UsageTable events={events} />
        </Card.Body>
      </Card>

      {/* Fairness Summary */}
      <Card className="mb-3 p-3">
        <Card.Body>
          <Card.Title>Fairness Summary</Card.Title>
          <Row>
            {Object.entries(fairness).map(([owner, count]) => (
              <Col xs={12} md={6} key={owner}>
                <p>
                  {owner}: {count} day{count !== 1 ? 's' : ''}
                </p>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>
    </Layout>
  );
};

export default Usage;
