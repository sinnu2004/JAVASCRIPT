// "https://home.openweathermap.org/api_keys"

const city = "delhi";
const apiKey = "2a4c6686091c26bf640e864bc7c92fe1";
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
).then(Response => {
    if(!Response.ok) throw new Error("network not respond");
    return Response.json();
}).then(data => {
    console.log(`weather in ${data.name}: ${data.main.temp}`);
}).catch(error => console.log("error fetching data", error));