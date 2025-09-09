import { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

// Named export for ScheduleEvent
export interface ScheduleEvent {
  date: string;
  owner: string;
  event: string;
  startTime: string;
  endTime: string;
  notes?: string;
}

interface ScheduleFormProps {
  onAddEvent: (event: ScheduleEvent) => void;
}

const ScheduleForm: React.FC<ScheduleFormProps> = ({ onAddEvent }) => {
  const [date, setDate] = useState('');
  const [owner, setOwner] = useState('');
  const [event, setEvent] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [notes, setNotes] = useState('');
  const [repeatWeekly, setRepeatWeekly] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !owner || !event || !startTime || !endTime) return;

    const baseDate = new Date(date);
    const endMonth = new Date(baseDate);
    endMonth.setMonth(endMonth.getMonth() + 1); // one month ahead

    const addEventForDate = (d: Date) => {
      onAddEvent({
        date: d.toISOString().split('T')[0],
        owner,
        event,
        startTime,
        endTime,
        notes,
      });
    };

    if (repeatWeekly) {
      let currentDate = new Date(baseDate);
      while (currentDate <= endMonth) {
        if (currentDate.getDay() === baseDate.getDay()) {
          addEventForDate(currentDate);
        }
        currentDate.setDate(currentDate.getDate() + 1);
      }
    } else {
      addEventForDate(baseDate);
    }

    // Reset form
    setDate('');
    setOwner('');
    setEvent('');
    setStartTime('');
    setEndTime('');
    setNotes('');
    setRepeatWeekly(false);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Row className="mb-2">
        <Col xs={12} md={3}>
          <Form.Control
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </Col>

        <Col xs={12} md={3} className="mt-2 mt-md-0">
          <Form.Select value={owner} onChange={(e) => setOwner(e.target.value)} required>
            <option value="">Select Owner</option>
            <option>James</option>
            <option>Sophie</option>
          </Form.Select>
        </Col>

        <Col xs={12} md={3} className="mt-2 mt-md-0">
          <Form.Control
            type="text"
            placeholder="Event Name"
            value={event}
            onChange={(e) => setEvent(e.target.value)}
            required
          />
        </Col>

        <Col xs={12} md={3} className="mt-2 mt-md-0 d-flex align-items-center">
          <Form.Check
            type="checkbox"
            label="Repeat Weekly"
            checked={repeatWeekly}
            onChange={(e) => setRepeatWeekly(e.target.checked)}
          />
        </Col>
      </Row>

      <Row className="mb-2 mt-2">
        <Col xs={12} md={3}>
          <Form.Control
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </Col>
        <Col xs={12} md={3} className="mt-2 mt-md-0">
          <Form.Control
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </Col>
        <Col xs={12} md={6} className="mt-2 mt-md-0">
          <Form.Control
            type="text"
            placeholder="Notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </Col>
      </Row>

      <Button type="submit" className="w-100 mt-3">
        Add Event
      </Button>
    </Form>
  );
};

export default ScheduleForm;
