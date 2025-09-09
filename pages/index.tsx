import type { NextPage } from 'next';
import Layout from '../components/Layout';
import { Card, Button, Row, Col, ListGroup } from 'react-bootstrap';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ScheduleEvent } from '../components/ScheduleForm';

const Dashboard: NextPage = () => {
  const [events, setEvents] = useState<ScheduleEvent[]>([]);
  const [today] = useState(new Date());

  // Load events from localStorage
  useEffect(() => {
    const savedEvents = localStorage.getItem('scheduleEvents');
    if (savedEvents) setEvents(JSON.parse(savedEvents));
  }, []);

  // Filter upcoming events (next 7 days)
  const upcomingEvents = events.filter((e) => {
    const eventDate = new Date(e.date);
    const diff = (eventDate.getTime() - today.getTime()) / (1000 * 3600 * 24);
    return diff >= 0 && diff <= 7;
  });

  // Determine car plan for today
  const getCarPlan = (): string => {
    const day = today.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    switch (day) {
      case 0: return "No one needs the car today.";
      case 1: 
      case 2: 
      case 3: return "James has the car today.";
      case 4: return "Sophie has the car today.";
      case 5: return "James has the car (drops Sophie off first).";
      case 6: return "Sophie has the car today.";
      default: return "";
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <Layout>
      {/* Today's Date */}
      <h5 className="text-center text-muted mb-1">{formatDate(today)}</h5>

      {/* Dashboard Title */}
      <h1 className="text-center mb-4">RidePlan Dashboard</h1>

      {/* Quick Links */}
      <Row className="mb-4">
        <Col xs={12} md={6} className="mb-2">
          <Link href="/schedules" passHref>
            <Button variant="primary" className="w-100">
              View Full Schedule
            </Button>
          </Link>
        </Col>
        <Col xs={12} md={6} className="mb-2">
          <Link href="/weather" passHref>
            <Button variant="success" className="w-100">
              Check Weather
            </Button>
          </Link>
        </Col>
      </Row>

      {/* Today's Car Plan */}
      <Card className="mb-4 p-3">
        <Card.Body>
          <Card.Title>Today's Car Plan</Card.Title>
          <p>{getCarPlan()}</p>
        </Card.Body>
      </Card>

      {/* Upcoming Events */}
      <Card className="mb-4 p-3">
        <Card.Body>
          <Card.Title>Upcoming Events (Next 7 Days)</Card.Title>
          {upcomingEvents.length === 0 ? (
            <p>No events scheduled this week.</p>
          ) : (
            <ListGroup>
              {upcomingEvents.map((e, index) => (
                <ListGroup.Item
                  key={index}
                  className={e.owner === 'James' ? 'bg-primary text-white' : 'bg-purple text-white'}
                  style={{ borderRadius: '5px', marginBottom: '4px' }}
                >
                  <strong>{e.owner}</strong>: {e.event} <br />
                  {e.date} | {e.startTime} - {e.endTime}
                  {e.notes ? ` | ${e.notes}` : ''}
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Card.Body>
      </Card>

      {/* Quick Car/Bike Summary Placeholder */}
      <Card className="p-3">
        <Card.Body>
          <Card.Title>Car & Bike Summary</Card.Title>
          <p>
            Quick summary of car usage, biking days, and upcoming transitions can go here.
          </p>
        </Card.Body>
      </Card>
    </Layout>
  );
};

export default Dashboard;
