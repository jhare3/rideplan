import { Calendar, dateFnsLocalizer, EventPropGetter } from 'react-big-calendar';
import { parse, startOfWeek, format, getDay } from 'date-fns';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { ScheduleEvent } from './ScheduleForm';

interface ScheduleCalendarProps {
  events: ScheduleEvent[];
  onDeleteEvent: (event: ScheduleEvent) => void;
}

const locales = {
  'en-US': require('date-fns/locale/en-US'),
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const ScheduleCalendar: React.FC<ScheduleCalendarProps> = ({ events, onDeleteEvent }) => {
  const calendarEvents = events.map((e) => ({
    ...e,
    title: `${e.owner}: ${e.event}`,
    start: new Date(`${e.date}T${e.startTime}`),
    end: new Date(`${e.date}T${e.endTime}`),
  }));

  const eventStyleGetter: EventPropGetter<any> = (event) => {
    let backgroundColor = event.owner === 'James' ? '#1E90FF' : '#800080';
    return {
      style: {
        backgroundColor,
        color: 'white',
        borderRadius: '5px',
        border: 'none',
        padding: '2px',
      },
    };
  };

  return (
    <div style={{ height: 600 }}>
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        startAccessor="start"
        endAccessor="end"
        defaultView="month"
        views={['month', 'week', 'day']}
        style={{ height: '100%' }}
        onSelectEvent={(e: any) => {
          if (confirm(`Delete event "${e.event}" on ${e.date}?`)) {
            onDeleteEvent(e);
          }
        }}
        eventPropGetter={eventStyleGetter}
      />
    </div>
  );
};

export default ScheduleCalendar;
