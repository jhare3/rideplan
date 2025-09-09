// components/WeatherCard.tsx
import { Card } from 'react-bootstrap';
import { WeatherData } from '../lib/weatherApi';

interface WeatherCardProps {
  data: WeatherData;
  bikeThreshold?: number; // temp threshold for biking
}

const WeatherCard: React.FC<WeatherCardProps> = ({ data, bikeThreshold = 40 }) => {
  const recommendation =
    data.temp >= bikeThreshold ? '🚲 Bike' : '🚗 Drive / 🚕 Ask for a ride';

  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>{data.date}</Card.Title>
        <Card.Text>
          Temp: {data.temp}°F <br />
          Weather: {data.description} <br />
          Recommendation: {recommendation}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default WeatherCard;
