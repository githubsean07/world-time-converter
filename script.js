const { DateTime } = luxon;

// Country + city → IANA timezone
// Large sample dataset with many countries & cities (including India & LATAM).
const CITY_TIMEZONES = {
  "United States": {
    "New York": "America/New_York",
    "Boston": "America/New_York",
    "Miami": "America/New_York",
    "Atlanta": "America/New_York",
    "Washington, D.C.": "America/New_York",
    "Philadelphia": "America/New_York",

    "Chicago": "America/Chicago",
    "Houston": "America/Chicago",
    "Dallas": "America/Chicago",
    "Austin": "America/Chicago",
    "Minneapolis": "America/Chicago",
    "New Orleans": "America/Chicago",

    "Denver": "America/Denver",
    "Salt Lake City": "America/Denver",

    "Phoenix": "America/Phoenix",

    "Los Angeles": "America/Los_Angeles",
    "San Diego": "America/Los_Angeles",
    "San Francisco": "America/Los_Angeles",
    "San Jose": "America/Los_Angeles",
    "Sacramento": "America/Los_Angeles",
    "Fresno": "America/Los_Angeles",
    "Portland": "America/Los_Angeles",
    "Seattle": "America/Los_Angeles",

    "Honolulu": "Pacific/Honolulu",
    "Anchorage": "America/Anchorage"
  },

  "Canada": {
    "Toronto": "America/Toronto",
    "Ottawa": "America/Toronto",
    "Montreal": "America/Toronto",
    "Quebec City": "America/Toronto",
    "Vancouver": "America/Vancouver",
    "Calgary": "America/Edmonton",
    "Edmonton": "America/Edmonton",
    "Winnipeg": "America/Winnipeg"
  },

  "Mexico": {
    "Mexico City": "America/Mexico_City",
    "Guadalajara": "America/Mexico_City",
    "Monterrey": "America/Monterrey",
    "Cancún": "America/Cancun",
    "Tijuana": "America/Tijuana"
  },

  "Brazil": {
    "São Paulo": "America/Sao_Paulo",
    "Rio de Janeiro": "America/Sao_Paulo",
    "Brasília": "America/Sao_Paulo",
    "Salvador": "America/Bahia",
    "Fortaleza": "America/Fortaleza",
    "Recife": "America/Recife",
    "Manaus": "America/Manaus"
  },

  "Argentina": {
    "Buenos Aires": "America/Argentina/Buenos_Aires",
    "Córdoba": "America/Argentina/Cordoba",
    "Rosario": "America/Argentina/Cordoba",
    "Mendoza": "America/Argentina/Mendoza"
  },

  "Chile": {
    "Santiago": "America/Santiago",
    "Punta Arenas": "America/Punta_Arenas",
    "Easter Island": "Pacific/Easter"
  },

  "Peru": {
    "Lima": "America/Lima",
    "Cusco": "America/Lima"
  },

  "Colombia": {
    "Bogotá": "America/Bogota",
    "Medellín": "America/Bogota",
    "Cali": "America/Bogota"
  },

  "Ecuador": {
    "Quito": "America/Guayaquil",
    "Guayaquil": "America/Guayaquil",
    "Galápagos": "Pacific/Galapagos"
  },

  "Uruguay": {
    "Montevideo": "America/Montevideo"
  },

  "Paraguay": {
    "Asunción": "America/Asuncion"
  },

  "Bolivia": {
    "La Paz": "America/La_Paz"
  },

  "Venezuela": {
    "Caracas": "America/Caracas"
  },

  "Panama": {
    "Panama City": "America/Panama"
  },

  "Costa Rica": {
    "San José": "America/Costa_Rica"
  },

  "Guatemala": {
    "Guatemala City": "America/Guatemala"
  },

  "Dominican Republic": {
    "Santo Domingo": "America/Santo_Domingo"
  },

  "Cuba": {
    "Havana": "America/Havana"
  },

  "Puerto Rico": {
    "San Juan": "America/Puerto_Rico"
  },

  "United Kingdom": {
    "London": "Europe/London",
    "Manchester": "Europe/London",
    "Birmingham": "Europe/London",
    "Edinburgh": "Europe/London",
    "Glasgow": "Europe/London"
  },

  "Ireland": {
    "Dublin": "Europe/Dublin",
    "Cork": "Europe/Dublin"
  },

  "France": {
    "Paris": "Europe/Paris",
    "Lyon": "Europe/Paris",
    "Marseille": "Europe/Paris",
    "Nice": "Europe/Paris",
    "Toulouse": "Europe/Paris"
  },

  "Germany": {
    "Berlin": "Europe/Berlin",
    "Munich": "Europe/Berlin",
    "Hamburg": "Europe/Berlin",
    "Frankfurt": "Europe/Berlin",
    "Cologne": "Europe/Berlin"
  },

  "Spain": {
    "Madrid": "Europe/Madrid",
    "Barcelona": "Europe/Madrid",
    "Valencia": "Europe/Madrid",
    "Seville": "Europe/Madrid"
  },

  "Portugal": {
    "Lisbon": "Europe/Lisbon",
    "Porto": "Europe/Lisbon"
  },

  "Italy": {
    "Rome": "Europe/Rome",
    "Milan": "Europe/Rome",
    "Naples": "Europe/Rome",
    "Turin": "Europe/Rome",
    "Florence": "Europe/Rome"
  },

  "Netherlands": {
    "Amsterdam": "Europe/Amsterdam",
    "Rotterdam": "Europe/Amsterdam",
    "The Hague": "Europe/Amsterdam"
  },

  "Belgium": {
    "Brussels": "Europe/Brussels",
    "Antwerp": "Europe/Brussels"
  },

  "Switzerland": {
    "Zurich": "Europe/Zurich",
    "Geneva": "Europe/Zurich",
    "Basel": "Europe/Zurich"
  },

  "Austria": {
    "Vienna": "Europe/Vienna",
    "Salzburg": "Europe/Vienna"
  },

  "Sweden": {
    "Stockholm": "Europe/Stockholm",
    "Gothenburg": "Europe/Stockholm"
  },

  "Norway": {
    "Oslo": "Europe/Oslo",
    "Bergen": "Europe/Oslo"
  },

  "Denmark": {
    "Copenhagen": "Europe/Copenhagen"
  },

  "Finland": {
    "Helsinki": "Europe/Helsinki"
  },

  "Czech Republic": {
    "Prague": "Europe/Prague"
  },

  "Poland": {
    "Warsaw": "Europe/Warsaw",
    "Kraków": "Europe/Warsaw"
  },

  "Hungary": {
    "Budapest": "Europe/Budapest"
  },

  "Greece": {
    "Athens": "Europe/Athens",
    "Thessaloniki": "Europe/Athens"
  },

  "Turkey": {
    "Istanbul": "Europe/Istanbul",
    "Ankara": "Europe/Istanbul",
    "Izmir": "Europe/Istanbul"
  },

  "Russia": {
    "Moscow": "Europe/Moscow",
    "Saint Petersburg": "Europe/Moscow"
  },

  "United Arab Emirates": {
    "Dubai": "Asia/Dubai",
    "Abu Dhabi": "Asia/Dubai"
  },

  "Saudi Arabia": {
    "Riyadh": "Asia/Riyadh",
    "Jeddah": "Asia/Riyadh"
  },

  "Qatar": {
    "Doha": "Asia/Qatar"
  },

  "Kuwait": {
    "Kuwait City": "Asia/Kuwait"
  },

  "Israel": {
    "Tel Aviv": "Asia/Jerusalem",
    "Jerusalem": "Asia/Jerusalem"
  },

  "Jordan": {
    "Amman": "Asia/Amman"
  },

  "Lebanon": {
    "Beirut": "Asia/Beirut"
  },

  "Iran": {
    "Tehran": "Asia/Tehran"
  },

  "India": {
    "Delhi": "Asia/Kolkata",
    "New Delhi": "Asia/Kolkata",
    "Mumbai": "Asia/Kolkata",
    "Bengaluru": "Asia/Kolkata",
    "Bangalore": "Asia/Kolkata",
    "Hyderabad": "Asia/Kolkata",
    "Chennai": "Asia/Kolkata",
    "Kolkata": "Asia/Kolkata",
    "Pune": "Asia/Kolkata",
    "Ahmedabad": "Asia/Kolkata"
  },

  "Pakistan": {
    "Karachi": "Asia/Karachi",
    "Lahore": "Asia/Karachi"
  },

  "Bangladesh": {
    "Dhaka": "Asia/Dhaka"
  },

  "Sri Lanka": {
    "Colombo": "Asia/Colombo"
  },

  "Nepal": {
    "Kathmandu": "Asia/Kathmandu"
  },

  "China": {
    "Beijing": "Asia/Shanghai",
    "Shanghai": "Asia/Shanghai",
    "Shenzhen": "Asia/Shanghai",
    "Guangzhou": "Asia/Shanghai",
    "Chengdu": "Asia/Shanghai",
    "Chongqing": "Asia/Shanghai"
  },

  "Hong Kong": {
    "Hong Kong": "Asia/Hong_Kong"
  },

  "Taiwan": {
    "Taipei": "Asia/Taipei"
  },

  "Japan": {
    "Tokyo": "Asia/Tokyo",
    "Osaka": "Asia/Tokyo",
    "Yokohama": "Asia/Tokyo",
    "Nagoya": "Asia/Tokyo",
    "Sapporo": "Asia/Tokyo"
  },

  "South Korea": {
    "Seoul": "Asia/Seoul",
    "Busan": "Asia/Seoul"
  },

  "Philippines": {
    "Manila": "Asia/Manila",
    "Cebu": "Asia/Manila",
    "Davao": "Asia/Manila"
  },

  "Singapore": {
    "Singapore": "Asia/Singapore"
  },

  "Malaysia": {
    "Kuala Lumpur": "Asia/Kuala_Lumpur",
    "Penang": "Asia/Kuala_Lumpur"
  },

  "Indonesia": {
    "Jakarta": "Asia/Jakarta",
    "Surabaya": "Asia/Jakarta",
    "Bandung": "Asia/Jakarta",
    "Bali (Denpasar)": "Asia/Makassar"
  },

  "Thailand": {
    "Bangkok": "Asia/Bangkok",
    "Chiang Mai": "Asia/Bangkok"
  },

  "Vietnam": {
    "Ho Chi Minh City": "Asia/Ho_Chi_Minh",
    "Hanoi": "Asia/Ho_Chi_Minh"
  },

  "Australia": {
    "Sydney": "Australia/Sydney",
    "Melbourne": "Australia/Sydney",
    "Brisbane": "Australia/Brisbane",
    "Canberra": "Australia/Sydney",
    "Adelaide": "Australia/Adelaide",
    "Perth": "Australia/Perth"
  },

  "New Zealand": {
    "Auckland": "Pacific/Auckland",
    "Wellington": "Pacific/Auckland",
    "Christchurch": "Pacific/Auckland"
  },

  "Fiji": {
    "Suva": "Pacific/Fiji"
  },

  "Samoa": {
    "Apia": "Pacific/Apia"
  },

  "Tonga": {
    "Nuku'alofa": "Pacific/Tongatapu"
  },

  "South Africa": {
    "Johannesburg": "Africa/Johannesburg",
    "Cape Town": "Africa/Johannesburg",
    "Durban": "Africa/Johannesburg",
    "Pretoria": "Africa/Johannesburg"
  },

  "Egypt": {
    "Cairo": "Africa/Cairo",
    "Alexandria": "Africa/Cairo"
  },

  "Nigeria": {
    "Lagos": "Africa/Lagos",
    "Abuja": "Africa/Lagos"
  },

  "Kenya": {
    "Nairobi": "Africa/Nairobi"
  },

  "Morocco": {
    "Casablanca": "Africa/Casablanca",
    "Rabat": "Africa/Casablanca"
  },

  "Ghana": {
    "Accra": "Africa/Accra"
  }
};

// Timezones you can pick as "time you know" (source).
const COMMON_TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Mexico_City",
  "America/Sao_Paulo",
  "America/Argentina/Buenos_Aires",
  "America/Bogota",
  "America/Lima",
  "America/Caracas",
  "America/Montevideo",
  "America/Santiago",
  "America/La_Paz",
  "America/Asuncion",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Madrid",
  "Europe/Moscow",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Asia/Shanghai",
  "Asia/Singapore",
  "Asia/Manila",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Australia/Sydney",
  "Pacific/Auckland",
  "Africa/Johannesburg"
];

function populateCountrySelect(selectEl, placeholderText) {
  selectEl.innerHTML = "";
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = placeholderText;
  selectEl.appendChild(placeholder);

  Object.keys(CITY_TIMEZONES)
    .sort()
    .forEach(country => {
      const opt = document.createElement("option");
      opt.value = country;
      opt.textContent = country;
      selectEl.appendChild(opt);
    });
}

function updateCitiesFor(index) {
  const countrySelect = document.getElementById(`targetCountry${index}`);
  const citySelect = document.getElementById(`targetCity${index}`);
  const country = countrySelect.value;

  citySelect.innerHTML = "";

  if (!country) {
    citySelect.disabled = true;
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "Select a country first";
    citySelect.appendChild(opt);
    return;
  }

  const cityMap = CITY_TIMEZONES[country];
  if (!cityMap) {
    citySelect.disabled = true;
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "No cities configured";
    citySelect.appendChild(opt);
    return;
  }

  citySelect.disabled = false;
  Object.keys(cityMap)
    .sort()
    .forEach(city => {
      const opt = document.createElement("option");
      opt.value = city;
      opt.textContent = city;
      citySelect.appendChild(opt);
    });
}

function initForm() {
  const tzSelect = document.getElementById("sourceTimezone");
  const dateInput = document.getElementById("sourceDate");
  const timeInput = document.getElementById("sourceTime");

  const country1 = document.getElementById("targetCountry1");
  const country2 = document.getElementById("targetCountry2");
  const country3 = document.getElementById("targetCountry3");

  // Fill timezone dropdown
  const tzSet = new Set(COMMON_TIMEZONES);
  Object.values(CITY_TIMEZONES).forEach(cityMap => {
    Object.values(cityMap).forEach(tz => tzSet.add(tz));
  });

  Array.from(tzSet)
    .sort()
    .forEach(tz => {
      const opt = document.createElement("option");
      opt.value = tz;
      opt.textContent = tz;
      tzSelect.appendChild(opt);
    });

  // Use user's current timezone if we can
  const local = DateTime.local();
  const guessedZone = local.zoneName;
  if (tzSet.has(guessedZone)) {
    tzSelect.value = guessedZone;
  }

  // Pre-fill date/time with now
  dateInput.value = local.toISODate();          // YYYY-MM-DD
  timeInput.value = local.toFormat("HH:mm");    // 24h

  // Populate countries
  populateCountrySelect(country1, "Select a country…");
  populateCountrySelect(country2, "(Optional) Not used");
  populateCountrySelect(country3, "(Optional) Not used");

  // Initialize city selects
  updateCitiesFor(1);
  updateCitiesFor(2);
  updateCitiesFor(3);

  // Events
  country1.addEventListener("change", () => updateCitiesFor(1));
  country2.addEventListener("change", () => updateCitiesFor(2));
  country3.addEventListener("change", () => updateCitiesFor(3));

  document.getElementById("timeForm").addEventListener("submit", onSubmit);
  document.getElementById("useNowButton").addEventListener("click", useNow);
}

function useNow() {
  const now = DateTime.local();
  document.getElementById("sourceDate").value = now.toISODate();
  document.getElementById("sourceTime").value = now.toFormat("HH:mm");

  const tzSelect = document.getElementById("sourceTimezone");
  const options = Array.from(tzSelect.options);
  const match = options.find(o => o.value === now.zoneName);
  if (match) {
    tzSelect.value = now.zoneName;
  }
}

function showError(message) {
  const box = document.getElementById("errorBox");
  const msg = document.getElementById("errorMessage");
  box.style.display = "block";
  msg.textContent = message;

  const card = document.getElementById("resultCard");
  card.classList.remove("show");
  card.innerHTML = "";
}

function clearError() {
  const box = document.getElementById("errorBox");
  box.style.display = "none";
  document.getElementById("errorMessage").textContent = "";
}

function formatOffset(offsetMinutes) {
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const abs = Math.abs(offsetMinutes);
  const hours = Math.floor(abs / 60);
  const minutes = abs % 60;
  return `${sign}${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function buildTargetsSentence(targets) {
  const pieces = targets.map(t =>
    `${t.day} ${t.time12} on ${t.dateNice} in ${t.city}, ${t.country} (${t.tz})`
  );

  if (pieces.length === 1) return pieces[0];
  if (pieces.length === 2) return `${pieces[0]} and ${pieces[1]}`;
  return `${pieces[0]}, ${pieces[1]} and ${pieces[2]}`;
}

function onSubmit(event) {
  event.preventDefault();
  clearError();

  const dateVal = document.getElementById("sourceDate").value;
  const timeVal = document.getElementById("sourceTime").value;
  const srcTz = document.getElementById("sourceTimezone").value;

  if (!dateVal || !timeVal || !srcTz) {
    showError("Please fill in date, time, and source timezone.");
    return;
  }

  const [year, month, day] = dateVal.split("-").map(Number);
  const [hour, minute] = timeVal.split(":").map(Number);

  let sourceDt = DateTime.fromObject(
    { year, month, day, hour, minute },
    { zone: srcTz }
  );

  if (!sourceDt.isValid) {
    showError("The source date or time is invalid. Please check the values.");
    return;
  }

  const targets = [];

  for (let i = 1; i <= 3; i++) {
    const countrySel = document.getElementById(`targetCountry${i}`);
    const citySel = document.getElementById(`targetCity${i}`);
    const country = countrySel.value;
    const city = citySel.value;

    if (i === 1) {
      if (!country || !city) {
        showError("Please select at least one target country and city (Location 1).");
        return;
      }
    } else {
      if (!country || !city) continue;
    }

    const cityMap = CITY_TIMEZONES[country] || {};
    const targetTz = cityMap[city];

    if (!targetTz) {
      showError(`No timezone configured for ${city}, ${country}.`);
      return;
    }

    const targetDt = sourceDt.setZone(targetTz);
    if (!targetDt.isValid) {
      showError(`Conversion failed for ${city}, ${country}.`);
      return;
    }

    const tgtDay = targetDt.toFormat("EEEE");
    const tgtTime12 = targetDt.toFormat("hh:mm a");
    const tgtDateNice = targetDt.toFormat("MM/dd/yyyy");
    const tgtOffset = formatOffset(targetDt.offset);

    targets.push({
      index: i,
      country,
      city,
      tz: targetTz,
      day: tgtDay,
      time12: tgtTime12,
      dateNice: tgtDateNice,
      offset: tgtOffset
    });
  }

  if (targets.length === 0) {
    showError("Please configure at least one valid target location.");
    return;
  }

  const srcDay = sourceDt.toFormat("EEEE");
  const srcTime12 = sourceDt.toFormat("hh:mm a");
  const srcDateNice = sourceDt.toFormat("MM/dd/yyyy");
  const srcOffset = formatOffset(sourceDt.offset);

  const targetsSentence = buildTargetsSentence(targets);
  const human = `When it is ${srcDay} ${srcTime12} on ${srcDateNice} in ${srcTz}, it is ${targetsSentence}.`;

  const card = document.getElementById("resultCard");

  const targetBlocksHtml = targets
    .map(
      t => `
      <div class="result-block">
        <div class="result-label">Target location ${t.index}</div>
        <div class="result-time">${t.day} ${t.time12}</div>
        <div class="result-meta">
          ${t.dateNice}<br/>
          ${t.city}, ${t.country}<br/>
          ${t.tz} · UTC${t.offset}
        </div>
      </div>
    `
    )
    .join("");

  card.innerHTML = `
    <div class="result-main-line">
      ${human}
    </div>
    <div class="result-columns">
      <div class="result-block">
        <div class="result-label">Time you know (source)</div>
        <div class="result-time">${srcDay} ${srcTime12}</div>
        <div class="result-meta">
          ${srcDateNice}<br/>
          Timezone: ${srcTz}<br/>
          UTC${srcOffset}
        </div>
      </div>
      ${targetBlocksHtml}
    </div>
  `;

  requestAnimationFrame(() => {
    card.classList.add("show");
  });
}

document.addEventListener("DOMContentLoaded", initForm);