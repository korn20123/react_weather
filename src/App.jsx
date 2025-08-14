import React, { useState, useEffect } from 'react';
function App() {
  const [weather, setWeather] = useState(null)
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const {latitude, longitude} = position.coords;
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
      const data = await response.json();
      setWeather(data.current_weather);
    });
  }, []);
  if(!weather) {
    return <p>loading...</p>
  }
  return (
    <div>
      <p>temperature: {weather.temperature}</p>
      <p>windspeed: {weather.windspeed}</p>
    </div>
  );
}
export default App;