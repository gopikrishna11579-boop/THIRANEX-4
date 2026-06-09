const apiKey = "YOUR_API_KEY";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
    const city = document.getElementById("cityInput").value.trim();

    if(city !== ""){
        getWeather(city);
    }
});

async function getWeather(city) {

    const errorMessage = document.getElementById("errorMessage");
    errorMessage.textContent = "";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found!");
        }

        const data = await response.json();

        document.getElementById("cityName").textContent =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temp").textContent =
            data.main.temp;

        document.getElementById("humidity").textContent =
            data.main.humidity;

        document.getElementById("wind").textContent =
            data.wind.speed;

        document.getElementById("condition").textContent =
            data.weather[0].description;

    }
    catch(error){
        errorMessage.textContent = error.message;
    }
}