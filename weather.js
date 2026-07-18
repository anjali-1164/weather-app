const userTab = document.querySelector("[data-userWeather]");
const searchTab = document.querySelector("[data-searchWeather]");
const userContainer = document.querySelector(".container");
const grantAccess = document.querySelector(".grant-location");
const searchForm = document.querySelector("[ data-searchForm]");
const loadingScreen = document.querySelector(".loading-con");
const userInfo= document.querySelector(".user-info-con"); 
// extra code
const errorContainer = document.querySelector(".error-con"); 
const errorText = document.querySelector("[data-errorText]");
//end

let currentTab = userTab;
const API_Key="db88d04b65ecf9f27f69e78d6ded79f5";
currentTab.classList.add("current-tab");
getfromSessoinStorage();

function switchTab(clickedTab){
    if(clickedTab !=currentTab){
        currentTab.classList.remove("current-tab");
        currentTab = clickedTab;
        currentTab.classList.add("current-tab");

          if(!searchForm.classList.contains("active")){
            userInfo.classList.remove("active");
            grantAccess.classList.remove("active");
            searchForm.classList.add("active");
          }
          else{
            searchForm.classList.remove("active");
            userInfo.classList.remove("active");
            getfromSessoinStorage();
          }
    }
  
}

userTab.addEventListener("click",()=>{
    switchTab(userTab);
});

searchTab.addEventListener("click",()=>{
    switchTab(searchTab);
});

function getfromSessoinStorage(){
    const localcoordinates = sessionStorage.getItem("user-coordinates");
if(!localcoordinates){
    grantAccess.classList.add("active");
}
else{
    const coordinates = JSON.parse(localcoordinates);
    fetchUserWeatherInfo(coordinates);
}
}
 async function fetchUserWeatherInfo(coordinates){
 const{lat,lon}=coordinates;
 grantAccess.classList.remove("active");
 loadingScreen.classList.add("active");
 try {
    // const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_Key}`);
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_Key}&units=metric`);
    const data =  await response.json();
    loadingScreen.classList.remove("active");
    if(data.cod=="404"){
        showError("Location not found");
        return;
    }
    userInfo.classList.add("active");
    randerWeatherInfo(data);
 } catch (error) {
    loadingScreen.classList.remove("active");
    showError("something went wrong!");
 }

 }
 function randerWeatherInfo(weatherInfo){
    const cityName = document.querySelector("[data-cityName]");
    const countryIcon = document.querySelector("[data-countryIcon]");
    const desc = document.querySelector("[data-weatherDesc]");
    const weatherIcon = document.querySelector("[data-weatherIcon]");
    const temp = document.querySelector("[data-temp]");
    const windspeed = document.querySelector("[data-windspeed]");
    const humidity = document.querySelector("[data-humidity]");
    const cloudiness = document.querySelector("[data-cloudiness]");
    cityName.innerText = weatherInfo?.name;
    countryIcon.src=`https://flagcdn.com/16x12/${weatherInfo?.sys?.country.toLowerCase()}.png`;
    desc.innerText = weatherInfo?.weather?.[0]?.description;
    weatherIcon.src = `http://openweathermap.org/img/wn/${weatherInfo?.weather?.[0]?.icon}.png`;
    temp.innerText = `${weatherInfo?.main?.temp} °C`;
    windspeed.innerText = `${weatherInfo?.wind?.speed} m/s`;
    humidity.innerText = `${weatherInfo?.main?.humidity} %`;
    cloudiness.innerText = `${weatherInfo?.clouds?.all}%`;
 }

 function getLocation(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(showPosition);
    }
    else{
        alert("No geolocation support available");
    }
 }
function showPosition(position){
    const userCoordinates = {
        lat:position.coords.latitude,
        
        lon: position.coords.longitude,
    }

    sessionStorage.setItem("user-coordinates",JSON.stringify(userCoordinates));
    fetchUserWeatherInfo(userCoordinates);
}

 const grantAccessBtn = document.querySelector("[data-grantAccess]");
 grantAccessBtn.addEventListener("click",getLocation);
  
 let searchInput = document.querySelector("[data-searchInput]");
 searchForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    if(searchInput.value=="") {
        return;
    }
    fetchSearchWeatherInfo(searchInput.value);

 });
  async function fetchSearchWeatherInfo(city){
    errorContainer.classList.remove("active");
    loadingScreen.classList.add("active");
    userInfo.classList.remove("active");
    grantAccess.classList.remove("active");

 
 try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_Key}&units=metric`);
    // const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_Key}`);
    const data =  await response.json();
    loadingScreen.classList.remove("active");
    //extra code
    if(data.cod =="404"){
        showError("City Not Found! Please try again ❌");
        return;
    }
    userInfo.classList.add("active");
    randerWeatherInfo(data);
 } catch (error) {
    loadingScreen.classList.remove("active");
    showError("Something went wrong! Please try again later");
 }
}
function showError(message){
  userInfo.classList.remove("active");
  grantAccess.classList.remove("active");
  loadingScreen.classList.remove("active");
  errorContainer.classList.add("active");
  errorText.innerText = message;
}
 