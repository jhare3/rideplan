// components/UsageTable.tsx
import { Table } from 'react-bootstrap';

export interface UsageEvent {
  day: string;
  owner: string;
  mode: 'Car' | 'Bike' | 'Ride';
}

interface UsageTableProps {
  events: UsageEvent[];
}

const UsageTable: React.FC<UsageTableProps> = ({ events }) => {
  if (events.length === 0) return <p>No usage logged yet.</p>;

  return (
    <div className="table-responsive">
      <Table striped hover>
        <thead>
          <tr>
            <th>Day</th>
            <th>Owner</th>
            <th>Mode</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e, idx) => (
            <tr key={idx}>
              <td>{e.day}</td>
              <td>{e.owner}</td>
              <td>{e.mode}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default UsageTable;
