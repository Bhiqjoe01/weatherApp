import React, { useState } from "react";
import './App.css';

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [darkmode, setDarkmode] = useState(false);
  
  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    try{
      const apikey = "1d924f62b3f527ee3c5b84af254fddd9";
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();
      console.log(apikey);
      
      if (response.ok) {
        setWeather(data);
      } else {
        setError(data.message);
        setWeather(null);
      }

    }
    catch (err) {
      setError("Failed to fetch weather data");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  function handlesubmite(e) {
    e.preventDefault();
    fetchWeather();
    setCity("");
    // console.log(city);

  }

  return (
    <div className={`App ${darkmode ? "dark-mode" : ""}`}>
      <form onSubmit={handlesubmite}>
         <button className="dark" onClick={() => setDarkmode(prev => !prev)} type="button">
          {darkmode ? "Light Mode" : "Dark Mode"}
        </button>
        <h1 className="title">Weather App 🌦️</h1> 
       

        <div className="search">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" disabled= {!city}>Search</button>
        </div>
        {loading && <p>Loading...</p>}
      {!loading && error && <p className="error">{error}</p>}
      {!loading && weather && (
        <div className="weather-card">
          {<h2>{weather.name}</h2> }
          { <p>{Math.round(weather.main.temp)}°C</p>}
          {<p>{weather.weather[0].description}</p> }
        </div>
      )}
      </form>
    </div>
  );
}

export default App;
