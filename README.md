# CLOUDly
# 🌤️ CLOUDly — Weather App

A clean, minimal weather web app built with vanilla JavaScript, HTML & CSS. Fetches real-time weather data using the OpenWeatherMap API and displays it with a modern frosted-glass UI.

---

## ✨ Features

- 🔍 **Search by city** — type any city name and get instant weather data
- 📍 **Auto-detect location** — fetches weather based on your current GPS coordinates
- 📅 **5-day forecast** — see upcoming weather with daily cards
- 🗺️ **Interactive map** — live map with temperature heatmap overlay using Leaflet.js
- 🕘 **Recent searches** — remembers your last 5 searched cities (saved to localStorage)
- 🌈 **Weather emojis** — dynamic emoji based on weather condition
- 🎨 **Frosted glass UI** — modern, minimalist design with blur effects

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML & CSS | Structure and styling |
| Vanilla JavaScript | Logic, API calls, DOM manipulation |
| OpenWeatherMap API | Real-time weather + 5-day forecast data |
| Leaflet.js | Interactive map rendering |
| OpenStreetMap | Base map tiles |
| localStorage | Persisting recent search history |

---

## 📁 Project Structure

```
skyo-weather-app/
│
├── index.html       # Main HTML structure
├── style.css        # All styling (frosted glass, flexbox layout)
├── script.js        # All JavaScript logic
└── README.md        # You are here!
```

---

## 🚀 Getting Started

### Run locally

1. Clone the repo:
```bash
git clone https://github.com/yourusername/skyo-weather-app.git
```

2. Navigate into the folder:
```bash
cd skyo-weather-app
```

3. Open `index.html` in your browser — that's it! No build tools or installations needed.

### Get your own API key

1. Sign up at [openweathermap.org](https://openweathermap.org)
2. Go to **API Keys** in your account
3. Copy your key and replace it in `script.js`:
```js
let apiKey = "your_api_key_here"
```

---

## 🔧 How It Works

**Fetching weather:**
```js
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
.then(x => x.json())
.then(data => showWeather(data))
```

**Geolocation:**
```js
navigator.geolocation.getCurrentPosition((position) => {
    let lat = position.coords.latitude
    let lon = position.coords.longitude
    // fetch weather using lat/lon
})
```

**Recent searches with localStorage:**
```js
localStorage.setItem("recentCities", JSON.stringify(searches))
```

---

## 📸 Screenshots

> *(Add a screenshot of your app here after deploying!)*
> Drag and drop an image into this README on GitHub to upload it.

---

## 🌐 Live Demo

🔗 [View Live](https://yourusername.github.io/skyo-weather-app/)

---

## 📚 What I Learned

- Working with **REST APIs** and async JavaScript (Promises, fetch)
- Using the **Geolocation API** built into browsers
- Persisting data with **localStorage**
- Integrating a third-party map library (**Leaflet.js**)
- Building a clean UI with **CSS backdrop-filter** and **flexbox**
- Structuring JS code using **reusable functions** (DRY principle)

---

## 🙋‍♀️ Author

**Aaratrika Bhardwaj**
- LinkedIn: 
- GitHub: [your GitHub link]

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
