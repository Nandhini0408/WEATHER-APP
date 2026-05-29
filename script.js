const apiKey = "1c7411bda4e5b82e8a99aa9d16d4959b";

const loader = document.getElementById("loader");

async function getWeather(cityInput){

    const city =
    cityInput ||
    document.getElementById("city").value.trim();

    if(city === ""){
        alert("Please enter city name");
        return;
    }

    loader.style.display = "block";

    try{

        const currentURL =
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

        const response = await fetch(currentURL);

        const data = await response.json();

        loader.style.display = "none";

        console.log(data);

        if(data.cod != 200){

            alert(data.message);
            return;
        }

        showWeather(data);

    }
    catch(error){

        loader.style.display = "none";

        console.log(error);

        alert("Something went wrong");
    }
}

function showWeather(data){

    document.getElementById("cityName").innerText =
    data.name;

    document.getElementById("temp").innerText =
    `🌡 Temperature: ${data.main.temp} °C`;

    document.getElementById("desc").innerText =
    `☁ Weather: ${data.weather[0].description}`;

    document.getElementById("humidity").innerText =
    `💧 Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").innerText =
    `🌬 Wind Speed: ${data.wind.speed} m/s`;

    const icon =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    document.getElementById("icon").src = icon;

    changeBackground(data.weather[0].main);
}

async function getLocationWeather(){

    navigator.geolocation.getCurrentPosition(

        async position => {

            try{

                const lat = position.coords.latitude;

                const lon = position.coords.longitude;

                loader.style.display = "block";

                const url =
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

                const response = await fetch(url);

                const data = await response.json();

                loader.style.display = "none";

                showWeather(data);

            }
            catch(error){

                loader.style.display = "none";

                alert("Location error");
            }
        }
    );
}

function changeBackground(weather){

    document.body.className = "";

    if(weather === "Clear"){

        document.body.classList.add("sunny");
    }
    else if(weather === "Clouds"){

        document.body.classList.add("cloudy");
    }
    else if(weather === "Rain"){

        document.body.classList.add("rainy");
    }
}

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerText = "☀";
    }
    else{

        themeBtn.innerText = "🌙";
    }
});

function handleEnter(event){

    if(event.key === "Enter"){

        getWeather();
    }
}