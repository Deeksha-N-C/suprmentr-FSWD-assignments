async function getWeather() {
    let city = document.getElementById("city").value;
    let status = document.getElementById("status");
    let weatherDiv = document.getElementById("weather");

    weatherDiv.innerHTML = "";

    if (city === "") {
        status.style.color = "red";
        status.textContent = "Please enter a city name!";
        return;
    }

    try {
        status.style.color = "blue";
        status.textContent = "Loading...";

        let response = await fetch(`https://wttr.in/${city}?format=j1`);

        if (!response.ok) {
            throw new Error("City not found");
        }

        let data = await response.json();

        let temp = data.current_condition[0].temp_C;
        let desc = data.current_condition[0].weatherDesc[0].value;
        let humidity = data.current_condition[0].humidity;

        status.style.color = "green";
        status.textContent = "Weather fetched successfully!";

        weatherDiv.innerHTML = `
            <h3>${city}</h3>
            <p>Temperature: ${temp}°C</p>
            <p>Condition: ${desc}</p>
            <p>Humidity: ${humidity}%</p>
        `;

    } catch (error) {
        status.style.color = "red";
        status.textContent = "Error fetching data. Please try again.";
    }
}