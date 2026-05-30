const API_KEY = "79267dd8ec054ad7888175958262905";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if(city===""){
        alert("Enter city");
        return;
    }

    if(!API_KEY || API_KEY === "YOUR_API_KEY"){
        alert("Please set your API key in script.js (API_KEY variable).");
        return;
    }

    // If user wants Indian weather, ensure country is included for better accuracy
    let query = city;
    if (!/[,].*\b(India|IN)\b/i.test(city) && !/india/i.test(city)) {
        query = city + ", India";
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(query)}&aqi=yes`;

    try{

        const response = await fetch(url);
        if (!response.ok) {
            const text = await response.text().catch(() => "");
            throw new Error(`API error: ${response.status} ${response.statusText} ${text}`);
        }
        const data = await response.json();

        document.getElementById("weatherCard").style.display="block";

        document.getElementById("city").innerText =
        `${data.location.name}, ${data.location.country}`;

        document.getElementById("temp").innerText =
        `${data.current.temp_c}°C`;

        document.getElementById("condition").innerText =
        data.current.condition.text;

        document.getElementById("icon").src =
        "https:" + data.current.condition.icon;

        document.getElementById("feels").innerText =
        data.current.feelslike_c + "°C";

        document.getElementById("humidity").innerText =
        data.current.humidity + "%";

        document.getElementById("wind").innerText =
        data.current.wind_kph + " km/h";

        document.getElementById("visibility").innerText =
        data.current.vis_km + " km";

        document.getElementById("cloud").innerText =
        data.current.cloud + "%";

        document.getElementById("uv").innerText =
        data.current.uv;

        document.getElementById("pressure").innerText =
        data.current.pressure_mb + " mb";

        document.getElementById("aqi").innerText =
        (data.current.air_quality && data.current.air_quality.pm2_5 !== undefined)
            ? Math.round(data.current.air_quality.pm2_5)
            : "N/A";

        document.getElementById("updated").innerText =
        "Last Updated: " + data.current.last_updated;

    }catch(error){
        alert("City not found");
        console.log(error);
    }
}

window.onload = () => {
    document.getElementById("cityInput").value="Delhi";
    getWeather();
}