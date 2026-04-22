async function getWeather(){

const city=document.getElementById("city").value

const res=await fetch("/weather/"+city)

const data=await res.json()

if(data.error){

document.getElementById("result").innerHTML="City not found"

return

}

document.getElementById("result").innerHTML=`

<h2>${data.name}</h2>
<p>Temperature: ${data.main.temp}°C</p>
<p>Weather: ${data.weather[0].main}</p>

`

}