// DOM SELECTIONS

let city = document.querySelector("#city_input") ;
let search_button = document.querySelector(".search_button") ;

let cel_value = document.querySelector(".cel_value") ;
let far_value = document.querySelector(".far_value") ;
let overview_content = document.querySelector(".overview_content") ;
let rain_value = document.querySelector(".rain_value") ;
let wind_value = document.querySelector(".wind_value") ;
let aqi_value = document.querySelector(".aqi_value") ;
let humidity_value = document.querySelector(".humidity_value") ;
let refresh_image = document.querySelector(".refresh_image") ;
let default_screen = document.querySelector(".default_screen") ;
let city_name = document.querySelector(".city_name") ;


// EVENT FUNCTION

async function search(eve) {

    if (!city.value.trim()) {
        alert("Please Enter A City Name");
        return;
    }

    default_screen.style.visibility = "visible";
    refresh_image.classList.add("rotation_class");

    try {
        let raw_weather_data = await fetch(`http://api.weatherapi.com/v1/current.json?key=2054963fb47d477b9d265801262006&q=${city.value}&aqi=no`);
        if (!raw_weather_data.ok) throw new Error("Weather city not found");
        let data_1 = await raw_weather_data.json();

        let raw_aqi_data = await fetch(`https://api.waqi.info/feed/${city.value}/?token=71ba21f0e8e40b0110a814b28a2db446a0aa3f95`);
        if (!raw_aqi_data.ok) throw new Error("AQI city not found");
        let data_2 = await raw_aqi_data.json();

        console.log(data_1) ;
        console.log(data_2) ;

        city_name.innerText = data_1.location.name ;

        cel_value.innerText = data_1.current.temp_c;
        far_value.innerText = data_1.current.temp_f;
        overview_content.innerText = data_1.current.condition.text;
        rain_value.innerText = data_1.current.chance_of_rain + " %";
        wind_value.innerText = data_1.current.wind_kph + " kph";
        aqi_value.innerText = data_2.data.aqi;
        humidity_value.innerText = data_1.current.humidity;

        default_screen.style.visibility = "hidden";

    } catch (error) {
        console.error("Fetching failed:", error);

        default_screen.style.visibility = "visible";
    } finally {
        refresh_image.classList.remove("rotation_class");
    }
}


// EVENT LISTENERS


search_button.addEventListener("click" , search) ;