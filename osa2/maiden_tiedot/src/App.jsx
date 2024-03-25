import { useState, useEffect } from 'react'
import networkService from './services/network'

const Header = ({ text, level }) => {
  const Level = level
  return (
    <Level>{text}</Level>
  )
}
const Text = ({ text }) => <div>{text}</div>
const Image = ({ source, height = 200 }) => <img  src={source} height={height} />
const ListItem = ({ item }) => <li>{item}</li>
const ListNoBullets = ({ list }) => <ul style={{ listStyleType: "none" }}>{list}</ul>
const ListWithBullets = ({ list }) => <ul >{list}</ul>
const ListItemWithButton = ({ item, buttonType, buttonText, handleClick}) => 
  <li>
    <span style={{display:"inline-block", minWidth: 200}}>{item}</span>
    <button type={buttonType} onClick={handleClick} >
      {buttonText}
    </button>
  </li>

const CountryShort = ({ country, handleShow }) => {
  return (
    <>
      <ListItemWithButton 
        item = {country.name.common}
        buttonType={"button"}
        buttonText={"show"}
        handleClick={() => handleShow(country.cca2)}  
      />
    </>
  )
}

const WeatherDataSection = ({ weather, capital }) => {
  if(!weather)
    return null

  return (
    <>
      <Header text={`Weather in ${capital}`} level={"h2"} />
      <Text text={`Temperature: ${weather.main.temp.toFixed(1)} °C`} />
      <Image source={networkService.getWeatherIconUrl(weather.weather[0].icon)} height = {100} />
      <Text text={`Wind: ${weather.wind.speed.toFixed(1)} m/s`} />
    </>
  )
}

const CountryFull = ({ country }) => {
  const [weather, setWeather] = useState(null)

  useEffect(
    () => {
      console.log('fetching weather...')
      networkService
        .getWeatherForCity(country.capitalInfo.latlng[0], country.capitalInfo.latlng[1])
        .then(weather => {
          setWeather(weather)
          console.log(weather)
        })
    },
    []
  )

  return (
    <>
      <Header text={country.name.common} level={"h1"} />
      <Text text={`Capital: ${country.capital[0]}`} />
      <Text text={`Population: ${country.population}`} />
      <Text text={`Area: ${country.area}`} />
      <Header text={"Languages"} level={"h3"} />
      <ListWithBullets
        list={
          Object.entries(country.languages).map(([k,v]) =>
            <ListItem
              key={k}
              item={v}
            />
          )
        }
      />
      <Image  source={country.flags.svg}/>
      <WeatherDataSection weather={weather} capital={country.capital[0]}/>
    </>
  )
}

const CountrySection = ({ countries, handleShow }) => {
  if (countries.length > 10) {
    return <Text text="Too many matches, specify another filter" />
  } else if (countries.length < 10 && countries.length > 1) {
    return <ListNoBullets 
      list = {
        countries.map(country =>
          <CountryShort
            key={country.cca2}
            country={country}
            handleShow={handleShow}
          />
        )
      }
    />
  } else if (countries.length === 1) {
    return <>
      <CountryFull country={countries[0]}/>
    </>
  } else {
    return <Text text="No matches, specify another filter" />
  }
}

const App = () => {
  const [filter, setFilter] = useState({search: "", countrycode: ""})
  const [countries, setCountries] = useState(null)

  useEffect(() => {
    console.log('fetching countries...')
    networkService
      .getAllCountries()
      .then(countries => {
        setCountries(countries)
      })
  }, [])

  if (!countries) {
    return null
  }

  const handleChange = (event) => {
    setFilter({search: event.target.value, countrycode: ""})
  }

  const setCountryCode = (cc) => {
    setFilter({search: filter.search, countrycode: cc})
  }

  const checkIfStringEmpty = (string) => !string || string.length === 0

  let countriesToShow = null
  if (checkIfStringEmpty(filter.countrycode)) {
    countriesToShow = checkIfStringEmpty(filter.search)
    ? countries
    : countries.filter(country => country.name.common.toLowerCase().includes(filter.search.toLowerCase()))
  } else {
    countriesToShow = countries.filter(country => country.cca2 === filter.countrycode)
  }
  
  return (
    <div>
      <form>
        find countries <input value={filter.search} onChange={handleChange} />
      </form>
        <CountrySection countries={countriesToShow} handleShow={setCountryCode} />
    </div>
  )
}

export default App
