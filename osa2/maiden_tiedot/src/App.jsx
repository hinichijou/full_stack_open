import { useState, useEffect } from 'react'
import axios from 'axios'

const Header = ({ text }) => <h1>{text}</h1>
const Text = ({ text }) => <div>{text}</div>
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

const CountryFull = ({ country }) => {
  return (
    <>
      <Header text={country.name.common} />
      <Text text={`Capital: ${country.capital[0]}`} />
      <Text text={`Population: ${country.population}`} />
      <Text text={`Area: ${country.area}`} />
      <Header text={"Languages"} />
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
      <img  src={country.flags.svg} height={500} />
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
    axios
      .get(` https://studies.cs.helsinki.fi/restcountries/api/all`)
      .then(response => {
        setCountries(response.data)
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
