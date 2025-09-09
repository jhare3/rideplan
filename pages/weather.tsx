import type { NextPage } from 'next';
import Layout from '../components/Layout';
import WeatherCard from '../components/WeatherCard';
import { useEffect, useState } from 'react';
import { fetchWeather, WeatherData } from '../lib/weatherApi';
import { Spinner } from 'react-bootstrap';

const Weather: NextPage = () => {
  const [weather, setWeather] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getWeather = async () => {
      const data = await fetchWeather();
      setWeather(data);
      setLoading(false);
    };
    getWeather();
  }, []);

  return (
    <Layout>
      <h1 className="mb-4 text-center">Weekly Weather & Ride Recommendations</h1>

      {loading ? (
        <div className="text-center mt-5">
          <Spinner animation="border" role="status" />
          <p>Loading weather...</p>
        </div>
      ) : (
        weather.map((day, idx) => <WeatherCard key={idx} data={day} />)
      )}
    </Layout>
  );
};

export default Weather;
