// lib/weatherApi.ts
import axios from 'axios';

export interface WeatherData {
  date: string;
  temp: number; // daily temperature in °F
  description: string; // weather description
}

export const fetchWeather = async (): Promise<WeatherData[]> => {
  try {
    // Open-Meteo example for Burlington, VT (replace lat/lon if needed)
    const res = await axios.get(
      'https://api.open-meteo.com/v1/forecast?latitude=44.4759&longitude=-73.2121&daily=temperature_2m_max,weathercode&timezone=America/New_York'
    );

    const days = res.data.daily.time;
    const temps = res.data.daily.temperature_2m_max;
    const weathercodes = res.data.daily.weathercode;

    const weatherMap: Record<number, string> = {
      0: 'Clear',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Fog',
      48: 'Depositing rime fog',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      80: 'Rain showers',
      81: 'Moderate rain showers',
      82: 'Violent rain showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with slight hail',
      99: 'Thunderstorm with heavy hail',
    };

    return days.map((day: string, idx: number) => ({
      date: day,
      temp: temps[idx],
      description: weatherMap[weathercodes[idx]] || 'Unknown',
    }));
  } catch (err) {
    console.error('Weather API error:', err);
    return [];
  }
};
