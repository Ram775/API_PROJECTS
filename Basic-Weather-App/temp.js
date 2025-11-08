document.getElementById('search').addEventListener('click', function() {
    const city = document.getElementById('city').value;
    const apiKey = '4529c4948f320ce4b3c04139225c6c38'; // Replace with your OpenWeatherMap API key
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
    fetch(apiURL)
      .then(response => response.json())
      .then(data => {
        const weatherResult = `
          <h2>${data.name}, ${data.sys.country}</h2>
          <p>Temperature: ${data.main.temp} °C</p>
          <p>Weather: ${data.weather[0].description}</p>
          <p>Humidity: ${data.main.humidity}%</p>
        `;
        document.getElementById('weather-result').innerHTML = weatherResult;
      })
      .catch(error => {
        document.getElementById('weather-result').innerHTML = '<p>Error fetching data. Try again!</p>';
        console.error('Error:', error);
      });
  });
  