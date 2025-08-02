// script.js
async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "13dd4dbc9666ebf734460cbc6385c09f"; // Replace with your OpenWeatherMap API key
  
  const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
  try {
    const response = await fetch(weatherURL);
    const data = await response.json();
    
    if (data.cod === 200) {
      document.getElementById("city").innerText = `${data.name}, ${data.sys.country}`;
      document.getElementById("temperature").innerText = `${Math.round(data.main.temp)}°C`;
      document.getElementById("status").innerText = data.weather[0].main;
      
      // Optionally show the forecast box with dummy data for now:
      const forecastHTML = `
        <div class="forecast-day"><span>Today</span><span>${Math.round(data.main.temp_max)}° / ${Math.round(data.main.temp_min)}°</span></div>
        <div class="forecast-day"><span>Tomorrow</span><span>-° / -°</span></div>
        <div class="forecast-day"><span>Mon</span><span>-° / -°</span></div>
      `;
      document.getElementById("forecast").innerHTML = forecastHTML;
      document.getElementById("forecastBox").style.display = "block";
    } else {
      document.getElementById("city").innerText = "City not found!";
      document.getElementById("temperature").innerText = "";
      document.getElementById("status").innerText = "";
      document.getElementById("forecastBox").style.display = "none";
    }
  } catch (error) {
    document.getElementById("city").innerText = "Error fetching data!";
    document.getElementById("temperature").innerText = "";
    document.getElementById("status").innerText = "";
    document.getElementById("forecastBox").style.display = "none";
  }
}
