// Replace with your own API key from https://openweathermap.org/api
const API_KEY = "YOUR_API_KEY_HERE";

const cityInput = document.getElementById('city');
const btn = document.getElementById('btn');
const resultCard = document.getElementById('result');
const cityName = document.getElementById('cityName');
const desc = document.getElementById('desc');
const temp = document.getElementById('temp');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const updated = document.getElementById('updated');
const errorEl = document.getElementById('error');

async function fetchWeather(city){
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
  const res = await fetch(url);
  if(!res.ok){
    const text = await res.text();
    throw new Error(res.status === 404 ? "City not found. Try again." : "Failed to fetch weather. " + text);
  }
  return res.json();
}

function showError(msg){
  errorEl.textContent = msg;
  errorEl.classList.remove('hidden');
  resultCard.classList.add('hidden');
}

function showResult(data){
  errorEl.classList.add('hidden');
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  desc.textContent = data.weather?.[0]?.description ?? 'N/A';
  temp.textContent = `${Math.round(data.main.temp)} °C`;
  humidity.textContent = `${data.main.humidity}%`;
  wind.textContent = `${Math.round(data.wind.speed)} m/s`;
  updated.textContent = `Updated: ${new Date(data.dt * 1000).toLocaleString()}`;
  resultCard.classList.remove('hidden');
}

btn.addEventListener('click', async ()=>{
  const city = cityInput.value.trim();
  if(!city){ showError("Please enter a city name."); return; }
  try{
    const data = await fetchWeather(city);
    showResult(data);
  }catch(err){
    showError(err.message);
  }
});

cityInput.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter'){ btn.click(); }
});
