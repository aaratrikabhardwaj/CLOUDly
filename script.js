let inpt=document.getElementById("input")
let heading=document.getElementById("h1")
let btn=document.getElementById("btn")
let y=document.getElementById("result")
let locbtn=document.getElementById("Locationbtn")
let fdiv=document.getElementsByClassName("forecast")
let apiKey="38529d30d7af6f0a155ac0411a05ab5f"
// define once outside both listeners
function showWeather(data) {
    let temp = data.main.temp
    let cityName = data.name
    let sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString()
    let sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString()
    let humidity = data.main.humidity
    let temp_min = data.main.temp_min
    let temp_max = data.main.temp_max
    let weatherEmojis = {
        "Clear": "☀️", "Clouds": "☁️", "Rain": "🌧️",
        "Drizzle": "🌦️", "Thunderstorm": "⛈️", "Snow": "❄️",
        "Mist": "🌫️", "Haze": "🌫️", "Fog": "🌫️"
    }
    let weatherMain = data.weather[0].main
    let emoji = weatherEmojis[weatherMain] || "🌡️"

    y.innerHTML = `
        <h1>WEATHER <br>${emoji}</h1>
        <h2>${cityName}</h2>
        <p>Temp: ${temp}°C</p>
        <p><i>${weatherMain}</i></p>
        <p><b>Humidity:</b> ${humidity}%</p>
        <p><b>Sunrise at:</b> ${sunrise}</p>
        <p><b>Sunset at:</b> ${sunset}</p>
        <p><b>Min Temp:</b> ${temp_min}°C</p>
        <p><b>Max Temp:</b> ${temp_max}°C</p>
        
    `
    // city search gives lat/lon inside data.coord
showMap(data.coord.lat, data.coord.lon)
}
function saveSearch(city){
    let searches=JSON.parse(localStorage.getItem("recentCities")) || []
    searches=searches.filter(c=> c!==city)
    searches.unshift(city)
    if(searches.length >5) searches.pop()
    localStorage.setItem("recentCities",JSON.stringify(searches))
    showRecentSearches()
}
function showRecentSearches(){
    let searches=JSON.parse(localStorage.getItem("recentCities")) || []
    let rdiv=document.getElementById("recentSearches")
    if(searches.length ===0){
        rdiv.innerHTML=""
        return
    }
    let chipsHTML=searches.map(city=>
        `<button class="chip" onclick="searchCity('${city}')">${city}</button>`).join("")
        rdiv.innerHTML=`<p> Recent: </p>` + chipsHTML
    

}
let map = null  // declare outside so we can reuse it

function showMap(lat, lon) {
    // if map already exists, remove it first
    if (map !== null) {
        map.remove()
        map = null
    }

    map = L.map('map').setView([lat, lon], 10)

    // base map layer (the actual street/terrain map)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: 'OpenStreetMap'
    }).addTo(map)

    // weather overlay layer (temperature colours from OpenWeatherMap)
    L.tileLayer(`https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${apiKey}`, {
        opacity: 0.5
    }).addTo(map)

    // marker on the city
    L.marker([lat, lon]).addTo(map)
}

function searchCity(city) {
    // current weather
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    fetch(url)
    .then(x => x.json())
    .then(data => {
        showWeather(data)
        showMap(data.coord.lat, data.coord.lon)
    })
}

btn.addEventListener("click",()=>{

let city=inpt.value
saveSearch(city)
searchCity(city)



let url1=`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
let resp=fetch(url1)
.then(resp=>resp.json())
.then(data=>{
    console.log(data)
    let daily=data.list.filter(entry=>entry.dt_txt.includes("12:00:00"))
    console.log(daily)
    let cards=""
    daily.forEach(day=>{
        let dateObj = new Date(day.dt_txt)
        let date = dateObj.toLocaleDateString("en-IN", { weekday: "short" }) // "Mon", "Tue" etc
        let temp = day.main.temp
    
    let humidity = day.main.humidity
    let temp_min = day.main.temp_min
    let temp_max = day.main.temp_max
    let weatherEmojis = {
        "Clear": "☀️", "Clouds": "☁️", "Rain": "🌧️",
        "Drizzle": "🌦️", "Thunderstorm": "⛈️", "Snow": "❄️",
        "Mist": "🌫️", "Haze": "🌫️", "Fog": "🌫️"
    }
    let weatherMain = day.weather[0].main
    let emoji = weatherEmojis[weatherMain] || "🌡️"
cards+=`
<div class="forecast-card" > 
    <b> ${date}</b>
    <p> ${emoji}</p>
    <p>Temp: ${temp}°C</p>
        <p><i>${weatherMain}</i></p>
        <p><b>Humidity:</b> ${humidity}%</p>
       
        <p><b>Min Temp:</b> ${temp_min}°C</p>
        <p><b>Max Temp:</b> ${temp_max}°C</p>
        
     </div>
`
    })
    fdiv[0].innerHTML=cards
})

})
locbtn.addEventListener("click",()=>{
    navigator.geolocation.getCurrentPosition((position)=>{
        let lat=position.coords.latitude
        let lon=position.coords.longitude
   
    let city=inpt.value

let url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
let x=fetch(url)
.then(x => x.json())
.then (data=>showWeather(data))
    },()=>{
 y.innerHTML=`<p> 🚫 Location Access Denied <br> Allow location access</p>`
    })
      showMap(lat,lon)         
})


   showRecentSearches() 


