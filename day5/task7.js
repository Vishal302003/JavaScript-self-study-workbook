//Task 7: Weather app: use latitude and longitude of a city and show the temperature from Open-Meteo.
const button = document.querySelector("#button");
const temperature = document.querySelector("#temperature");

async function getWeather() {
    try{
        const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=21.1702&longitude=72.8311&current_weather=true")

        if(!res.ok){
            throw new Error("Something went wrong" + res.status);
        }
        const data = await res.json();
        console.log(data);
        temperature.textContent="Temperature " + data.current_weather.temperature + " °C";
    }
    catch(err){
        temperature.textContent=err.message;
    }
}

button.addEventListener("click",getWeather);