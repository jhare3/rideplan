import type { NextPage } from 'next';
import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import ScheduleForm, { ScheduleEvent } from '../components/ScheduleForm';
import ScheduleCalendar from '../components/ScheduleCalendar';
import { Card } from 'react-bootstrap';

const Schedules: NextPage = () => {
  const [events, setEvents] = useState<ScheduleEvent[]>([]);

  // Load events from localStorage on mount
  useEffect(() => {
    const savedEvents = localStorage.getItem('scheduleEvents');
    if (savedEvents) setEvents(JSON.parse(savedEvents));
  }, []);

  // Save events to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('scheduleEvents', JSON.stringify(events));
  }, [events]);

  const handleAddEvent = (event: ScheduleEvent) => {
    setEvents((prev) => [...prev, event]);
  };

  const handleDeleteEvent = (eventToDelete: ScheduleEvent) => {
    setEvents((prev) =>
      prev.filter(
        (e) =>
          !(
            e.date === eventToDelete.date &&
            e.startTime === eventToDelete.startTime &&
            e.endTime === eventToDelete.endTime &&
            e.event === eventToDelete.event &&
            e.owner === eventToDelete.owner
          )
      )
    );
  };

  return (
    <Layout>
      <h1 className="mb-4 text-center">Schedule</h1>

      {/* Add Event Form */}
      <Card className="mb-4 p-3">
        <ScheduleForm onAddEvent={handleAddEvent} />
      </Card>

      {/* Calendar View */}
      <Card className="p-3">
        <Card.Body>
          <Card.Title>Upcoming Events</Card.Title>
          {events.length === 0 ? (
            <p>No events added yet.</p>
          ) : (
            <ScheduleCalendar events={events} onDeleteEvent={handleDeleteEvent} />
          )}
        </Card.Body>
      </Card>
    </Layout>
  );
};

export default Schedules;
