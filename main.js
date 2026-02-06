let user = document.querySelector(".search-box");
let search = document.querySelector(".search-icon");

search.addEventListener("click", () => {
  function checkUrl() {
    let city = user.value.trim();
    if (city === "") {
      alert("plz chek name");
      return null;
    }

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=6437c8810d8204bda6f752ef1cf827e0`;

    return url;
  }
  let mood=document.querySelector(".img-box img");
  let temp = document.querySelector(".temp-box p");
  let hmty = document.querySelector(".res-hmty p");
  let wind = document.querySelector(".res-wind p");
  let type = document.querySelector(".res-type p");

  async function fetchAPI() {
    let data = await fetch(checkUrl());
    let response = await data.json();
    temp.innerHTML = Math.round(273 - response.main.temp) + "°C";
    hmty.innerHTML = "Humidity :" + response.main.humidity;
    wind.innerHTML = "Wind :" + Math.round(response.wind.speed) + "Km/h";
    type.innerHTML = "Weather :" + response.weather[0].main;
    if(response.weather[0].main=="clear"){
        mood.src='sunny.png';
    }
  if(response.weather[0].main=="cloud"){
        mood.src='snowy.png';
    }
  
    if(response.weather[0].main=="clear"){
        mood.src='snowy.png';
    }
    else{
      mood.src='sunny.png';
    }
    
  }
  fetchAPI();
});
