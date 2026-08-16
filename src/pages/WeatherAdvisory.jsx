import { useState } from "react";
import axios from "axios";

function WeatherAdvisory() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:5000/weather/${city}`
      );

      setWeather(response.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching weather");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">
        ☁️ Weather Advisory
      </h1>

      <input
        type="text"
        placeholder="Enter City Name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="border p-3 rounded-lg"
      />

      <button
        onClick={getWeather}
        className="bg-blue-600 text-white px-6 py-3 ml-3 rounded-lg"
      >
        Get Weather
      </button>

      {weather && (
        <div className="mt-6 bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-bold">
            📍 {weather.city}
          </h2>

          <p className="mt-2">
            🌡 Temperature: {weather.temperature} °C
          </p>

          <p>
            💧 Humidity: {weather.humidity} %
          </p>

          <p className="mt-3 text-green-700 font-semibold">
            🌱 {weather.recommendation}
          </p>
        </div>
      )}
    </div>
  );
}

export default WeatherAdvisory;