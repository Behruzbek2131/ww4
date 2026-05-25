const input = document.querySelector("input");
const btn = document.getElementById("btn");

const h1 = document.getElementById("h1");
const h3 = document.getElementById("h3");
const time = document.getElementById("time");

const tempText = document.getElementById("temp");

const maxTemp = document.querySelector(".maxTemp p");
const minTemp = document.querySelector(".minTemp p");
const humidity = document.querySelector(".humadity p");
const cloudy = document.querySelector(".cloudy p");
const wind = document.querySelector(".wind p");

const weatherImg = document.querySelector(".obhavo_img img");

async function getWeather(city) {
    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=0101d8e61bc04c7fb9580547251103&q=${city}&aqi=no`
        );

        const data = await response.json();

        if (data.error) {
            alert("Shahar topilmadi!");
            return;
        }

        // Default ma'lumotlarni yangilaydi
        h1.textContent = `${data.current.temp_c}°`;
        h3.textContent = data.location.name;

        time.textContent =
            `${data.location.localtime}`;

        tempText.textContent =
            data.current.condition.text;

        maxTemp.textContent =
            `${data.current.feelslike_c}°`;

        minTemp.textContent =
            `${data.current.temp_c}°`;

        humidity.textContent =
            `${data.current.humidity}%`;

        cloudy.textContent =
            `${data.current.cloud}%`;

        wind.textContent =
            `${data.current.wind_kph} km/h`;

        weatherImg.src =
            `https:${data.current.condition.icon}`;
        weatherImg.classList.add("obhavo_img");

        const condition = data.current.condition.text.toLowerCase();

        const isDay = data.current.is_day;

        const month = new Date().getMonth() + 1;

        let season = "";

        // FASL
        if (month == 12 || month <= 2) { 
            season = "winter";
        }
        else if (month >= 3 && month <= 5) {
            season = "spring";
        }
        else if (month >= 6 && month <= 8) {
            season = "summer";
        }
        else {
            season = "autumn";
        }
    } catch (error) {
        console.log(error);
    }
}

// Button bosilganda
btn.addEventListener("click", () => {
    const city = input.value.trim();

    if (city !== "") {
        getWeather(city);
        input.value = "";
    }
});

// Enter bosilganda ham ishlaydi
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        btn.click();
    }
});

getWeather("Urganch");

