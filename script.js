let use24Hour = true;
let selectedLocation = null;

/* ===== SUPPORTED CITIES ===== */
const CITIES = [
  // 🌏 Asia
  { name: "Manila", tz: "Asia/Manila" },
  { name: "Tokyo", tz: "Asia/Tokyo" },
  { name: "Osaka", tz: "Asia/Tokyo" },
  { name: "Seoul", tz: "Asia/Seoul" },
  { name: "Beijing", tz: "Asia/Shanghai" },
  { name: "Shanghai", tz: "Asia/Shanghai" },
  { name: "Shenzhen", tz: "Asia/Shanghai" },
  { name: "Hong Kong", tz: "Asia/Hong_Kong" },
  { name: "Taipei", tz: "Asia/Taipei" },
  { name: "Singapore", tz: "Asia/Singapore" },
  { name: "Kuala Lumpur", tz: "Asia/Kuala_Lumpur" },
  { name: "Bangkok", tz: "Asia/Bangkok" },
  { name: "Jakarta", tz: "Asia/Jakarta" },
  { name: "Mumbai", tz: "Asia/Kolkata" },
  { name: "Delhi", tz: "Asia/Kolkata" },
  { name: "Dubai", tz: "Asia/Dubai" },
  { name: "Riyadh", tz: "Asia/Riyadh" },

  // 🌍 Europe
  { name: "London", tz: "Europe/London" },
  { name: "Paris", tz: "Europe/Paris" },
  { name: "Berlin", tz: "Europe/Berlin" },
  { name: "Rome", tz: "Europe/Rome" },
  { name: "Madrid", tz: "Europe/Madrid" },
  { name: "Barcelona", tz: "Europe/Madrid" },
  { name: "Amsterdam", tz: "Europe/Amsterdam" },
  { name: "Vienna", tz: "Europe/Vienna" },
  { name: "Prague", tz: "Europe/Prague" },
  { name: "Stockholm", tz: "Europe/Stockholm" },
  { name: "Helsinki", tz: "Europe/Helsinki" },
  { name: "Moscow", tz: "Europe/Moscow" },

  // 🌎 North America
  { name: "New York", tz: "America/New_York" },
  { name: "Washington D.C.", tz: "America/New_York" },
  { name: "Miami", tz: "America/New_York" },
  { name: "Chicago", tz: "America/Chicago" },
  { name: "Dallas", tz: "America/Chicago" },
  { name: "Denver", tz: "America/Denver" },
  { name: "Los Angeles", tz: "America/Los_Angeles" },
  { name: "San Francisco", tz: "America/Los_Angeles" },
  { name: "Seattle", tz: "America/Los_Angeles" },
  { name: "Vancouver", tz: "America/Vancouver" },
  { name: "Toronto", tz: "America/Toronto" },
  { name: "Mexico City", tz: "America/Mexico_City" },

  // 🌎 South America
  { name: "Buenos Aires", tz: "America/Argentina/Buenos_Aires" },
  { name: "São Paulo", tz: "America/Sao_Paulo" },
  { name: "Rio de Janeiro", tz: "America/Sao_Paulo" },
  { name: "Santiago", tz: "America/Santiago" },
  { name: "Lima", tz: "America/Lima" },
  { name: "Bogotá", tz: "America/Bogota" },

  // 🌍 Africa
  { name: "Cairo", tz: "Africa/Cairo" },
  { name: "Johannesburg", tz: "Africa/Johannesburg" },
  { name: "Cape Town", tz: "Africa/Johannesburg" },
  { name: "Lagos", tz: "Africa/Lagos" },

  // 🌏 Oceania
  { name: "Sydney", tz: "Australia/Sydney" },
  { name: "Melbourne", tz: "Australia/Melbourne" },
  { name: "Brisbane", tz: "Australia/Brisbane" },
  { name: "Auckland", tz: "Pacific/Auckland" }
];

/* ===== FORMAT ===== */
function formatTime(date, tz) {
  return new Intl.DateTimeFormat([], {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !use24Hour
  }).format(date);
}

function formatDate(date, tz) {
  return new Intl.DateTimeFormat([], {
    timeZone: tz,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}

/* ===== FLASH ===== */
function flashClock() {
  const clock = document.getElementById("localTime");
  clock.classList.remove("flash");
  void clock.offsetWidth;
  clock.classList.add("flash");
}

/* ===== UPDATE CLOCK ===== */
function updateClock() {
  const now = new Date();
  const tz = selectedLocation
    ? selectedLocation.tz
    : Intl.DateTimeFormat().resolvedOptions().timeZone;

  document.getElementById("localTime").innerText = formatTime(now, tz);
  document.getElementById("localDate").innerText = formatDate(now, tz);
  document.getElementById("locationLabel").innerText =
    selectedLocation ? `Time in ${selectedLocation.name}` : "Local Time";
}

setInterval(updateClock, 1000);
updateClock();

/* ===== CLICKABLE CITIES ===== */
document.querySelectorAll(".city").forEach(el => {
  el.addEventListener("click", () => {
    selectedLocation = {
      name: el.dataset.city,
      tz: el.dataset.tz
    };
    flashClock();
    updateClock();
  });
});

/* ===== US TIME ZONES ===== */
document.querySelectorAll("#timeZones li").forEach(el => {
  el.addEventListener("click", () => {
    selectedLocation = {
      name: el.dataset.name,
      tz: el.dataset.tz
    };
    flashClock();
    updateClock();
  });
});

/* ===== AUTOCOMPLETE SEARCH ===== */
const input = document.getElementById("citySearch");
const suggestions = document.getElementById("suggestions");

input.addEventListener("input", () => {
  suggestions.innerHTML = "";
  const value = input.value.toLowerCase();
  if (!value) return;

  CITIES.filter(city =>
    city.name.toLowerCase().includes(value)
  ).forEach(city => {
    const li = document.createElement("li");
    li.textContent = city.name;
    li.onclick = () => {
      selectedLocation = city;
      input.value = "";
      suggestions.innerHTML = "";
      flashClock();
      updateClock();
    };
    suggestions.appendChild(li);
  });
});

/* ===== BUTTONS ===== */
document.getElementById("resetBtn").onclick = () => {
  selectedLocation = null;
  flashClock();
  updateClock();
};

document.getElementById("darkModeBtn").onclick = () =>
  document.body.classList.toggle("dark-mode");

document.getElementById("hourFormatBtn").onclick = e => {
  use24Hour = !use24Hour;
  e.target.innerText =
    use24Hour ? "Switch to 12‑Hour" : "Switch to 24‑Hour";
};