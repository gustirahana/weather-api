require('dotenv').config();
const dayjs = require('dayjs');

async function getJakartaWeather() {
  const apiKey = process.env.OPENWEATHERMAP_API_KEY;
  if (!apiKey) {
    console.error("Error: Please set your API key");
    return;
  }

  const city = 'Jakarta';
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    console.log(`Weather Forecast:`);
    
    let currentDay = '';
    const firstDay = data.list[0].dt_txt.split(' ')[0];
    let daysCount = 0;

    for (const item of data.list) {
      const dateStr = item.dt_txt.split(' ')[0];
      
      // Skip the current day
      if (dateStr === firstDay) continue;
      
      if (dateStr !== currentDay) {
        currentDay = dateStr;
        
        const formattedDate = dayjs(item.dt * 1000).format('ddd, DD MMM YYYY');
        const temp = item.main.temp.toFixed(2);
        
        console.log(`${formattedDate}: ${temp}°C`);
        daysCount++;
        
        if (daysCount === 5) break;
      }
    }
  } catch (error) {
    console.error("Error fetching weather data:", error.message);
  }
}

getJakartaWeather();
