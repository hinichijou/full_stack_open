import axios from 'axios'
// muuttujassa api_key on API-avaimen arvo
const api_key = import.meta.env.VITE_OPEN_WEATHER
const countriesUrl = 'https://studies.cs.helsinki.fi/restcountries/api/all'

const getAllCountries = () => {
  const request = axios.get(countriesUrl)
  return request.then(response => response.data)
}

const getWeatherUrl = (latitude, longitude) => {
  return `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${api_key}&units=metric`
}

const getWeatherIconUrl = (icon) => {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`
}

const getWeatherForCity = (latitude, longitude) => {
  const request = axios.post(getWeatherUrl(latitude, longitude))
  return request.then(response => response.data)
}

export default { 
  getAllCountries, 
  getWeatherForCity,
  getWeatherIconUrl
}