function details() {
    const city = document.querySelector('.search').value.trim();
    if (city == "") {
        alert("Enter the city to proceed");
        return;
    }
    const apiKey = "b00b11e5bcda4dc8a1e143225260702";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
    const value = fetch(url).
        then(response => {
            return response.json();
        }).then(data => {
            const temperature = data.current.temp_c;
            const cityName = data.location.name;
            const humidity = data.current.humidity;
            const windSpeed = data.current.wind_kph;
            const condition = data.current.condition.text;
            const icon = data.current.condition.icon;
            document.querySelector("h2").innerHTML = temperature + "°C";
            document.querySelector('.city').innerHTML = cityName;
            document.querySelector('.info1').innerHTML = humidity + "% <br> Humidity";
            document.querySelector('.info2').innerHTML = windSpeed + " Km/hr <br> Wind Speed";
            document.querySelector('.condition').innerHTML=condition;
            const weatherImg=document.querySelector(".wimg");
            console.log(temperature, cityName, humidity, windSpeed, condition, icon);
            if (condition.includes("Cloud")) {
                weatherImg.src = "clouds.png";
            }
            else if (condition.includes("Rain")) {
                weatherImg.src = "rain.png";
            }
            else if (condition.includes("Clear") || condition.includes("Sunny")) {
                weatherImg.src = "clear.png";
            }
            else if (condition.includes("Mist") || condition.includes("Fog")) {
                weatherImg.src = "mist1.png";
            }
            else if (condition.includes("Snow")) {
                weatherImg.src = "snow.png";
            }
            else {
                weatherImg.src = "https:" + icon;
            }
        });
}