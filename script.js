const input = document.getElementById("input");
const div = input.parentElement;
let lastSearchedCity = "";
const key = "94d8aa0cea4278b65bdc174a95fb229b";
const iconMap = {
  "01d": "wi-day-sunny",
  "01n": "wi-night-clear",
  "02d": "wi-day-cloudy",
  "02n": "wi-night-alt-cloudy",
  "03d": "wi-cloud",
  "03n": "wi-cloud",
  "04d": "wi-cloudy",
  "04n": "wi-cloudy",
  "09d": "wi-showers",
  "09n": "wi-showers",
  "10d": "wi-day-rain",
  "10n": "wi-night-alt-rain",
  "11d": "wi-thunderstorm",
  "11n": "wi-thunderstorm",
  "13d": "wi-snow",
  "13n": "wi-snow",
  "50d": "wi-fog",
  "50n": "wi-fog",
};

let darkModusButton = document.getElementById("darkModusButton");

function darkModus() {
  document.body.classList.toggle("dark");
  let darkModusButton = document.getElementById("darkModusButton");
  if (darkModusButton) {
    darkModusButton.textContent = document.body.classList.contains("dark")
      ? "☀︎"
      : "☾";
  }
}

darkModusButton.addEventListener("click", darkModus);

input.addEventListener("focus", () => {
  div.style.borderColor = "blue";
});

input.addEventListener("blur", () => {
  div.style.borderColor = "";
});

const searchButton = document.getElementById("searchButton");
searchButton.addEventListener("click", inputHandeling);

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    inputHandeling();
  }
});

async function fetchWeather(city) {
  try {
    let res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`,
    );
    let cityWeatherInfo = await res.json();
    if (cityWeatherInfo.cod == "404") {
      alert("city Not Found");
      input.value = "";
      return;
    }
    return cityWeatherInfo;
  } catch (error) {
    console.log(error);
  }
}

async function inputHandeling() {
  let inputValue = input.value;
  let data = await fetchWeather(inputValue);
  if (!data) return;
  renderUI(data);
}

function renderUI(weatherData) {
  let location = document.getElementById("exactLocation");
  let mainTemp = document.getElementById("mainTemp");
  let symbol = document.getElementById("symbol");
  let description = document.getElementById("description");
  let humidity = document.getElementById("humidity");
  let wind = document.getElementById("wind");
  let visibility = document.getElementById("visibility");
  let pressure = document.getElementById("pressure");

  lastSearchedCity = weatherData.name;
  location.innerText = `${weatherData.name}, ${weatherData.sys.country}`;
  mainTemp.innerText = Math.round(weatherData.main.temp);
  description.innerHTML = weatherData.weather[0].description
    .split(" ")
    .join("<br>")
    .toUpperCase();
  const iconCode = weatherData.weather[0].icon;
  const iconClass = iconMap[iconCode];
  symbol.innerHTML = `<i class="wi ${iconClass}"></i>`;
  humidity.innerText = `${weatherData.main.humidity}%`;
  wind.innerText = `${weatherData.wind.speed} KM/H`;
  visibility.innerText = `${Math.round(weatherData.visibility / 1000)} KM`;
  pressure.innerText = `${weatherData.main.pressure}HPA`;
}

let fullReportButton = document.getElementById("fullReportButton");
fullReportButton.addEventListener("click", () => {
  window.open(`https://wttr.in/${lastSearchedCity}`, "_blank");
  input.value = "";
});

fetchWeather("Lindau (Bodensee)").then((data) => renderUI(data));
