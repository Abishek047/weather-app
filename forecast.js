const apiKey = "aad95da74e3eb6569a11015e5305f4b6"; // Replace with your OpenWeatherMap API key

function getForecast() {
  const city = document.getElementById("forecastCity").value.trim();
  if (!city) {
    alert("Please enter a city");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error("City not found");
      return res.json();
    })
    .then(data => displayForecast(data))
    .catch(err => alert("Error: " + err.message));
}

function displayForecast(data) {
  const container = document.getElementById("forecastContainer");
  container.innerHTML = "";

  // Filter one forecast per day (at 12:00)
  const dailyData = data.list.filter(entry => entry.dt_txt.includes("12:00:00"));

  dailyData.forEach(day => {
    const card = document.createElement("div");
    card.classList.add("forecast-card");

    const date = new Date(day.dt * 1000).toDateString();
    const temp = day.main.temp;
    const desc = day.weather[0].description;
    const icon = day.weather[0].icon;

    card.innerHTML = `
      <h3>${date}</h3>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="icon">
      <p><strong>${temp}°C</strong></p>
      <p>${desc}</p>
    `;

    container.appendChild(card);
  });
}
