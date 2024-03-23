import { useState, useEffect } from 'react'
import axios from 'axios'

const Person = ({ person }) => {
  return (
      <li>{person.name} {person.number}</li>
  )
}

const Persons = ({ personsToShow }) => {
  return personsToShow.map(person =>
    <Person key={person.name} person={person} />
  )
}

const InputForm = ({title, value, onChange}) => {
  return <div>
    {title}: <input
      value={value}
      onChange={onChange}
    />
  </div>
}

const Button = ({ type, text }) => (
  <button type={type}>
    {text}
  </button>
)

const Filter = ({ value, onChange }) => {
  const searchtitle = 'Filter shown with'
  return <InputForm title={searchtitle} value={value} onChange={onChange}/>
}

const PersonForm = ({ newName, handleNameChange, newNumber, handleNumberChange,  }) => {
  const nametitle = 'Name'
  const numbertitle = 'Number'
  const addbuttontext = 'add'

  return (
    <>
      <InputForm title={nametitle} value={newName} onChange={handleNameChange} />
      <InputForm title={numbertitle} value={newNumber} onChange={handleNumberChange} />
      <Button type="submit" text={addbuttontext} />
    </>
  )
}

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    console.log('effect')
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        console.log('promise fulfilled')
        setPersons(response.data)
      })
  }, [])
  console.log('render', persons.length, 'persons')

  const checkIfStringEmpty = (string) => !string || string.length === 0

  const addPerson = (event) => {
    event.preventDefault()
    if (checkIfStringEmpty(newName)) {
      alert(`Please add a name`);
    } else if (checkIfStringEmpty(newNumber)) {
      alert(`Please add a number`);
    } else if (persons.find((person) => person.name === newName) != undefined) {
      alert(`${newName} is already added to phonebook`);
    } else {
      const personObject = {
        name: newName,
        number: newNumber
      }
    
      setPersons(persons.concat(personObject))
      setNewName('')
      setNewNumber('')
    }
  }

  const handleNameChange = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
  }

  const handleSearchChange = (event) => {
    console.log(event.target.value)
    setSearch(event.target.value)
  }

  const personsToShow = checkIfStringEmpty(search)
    ? persons
    : persons.filter(person => person.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter value={search} onChange={handleSearchChange}/>
      <h2>Add a new</h2>
      <form onSubmit={addPerson}>
        <PersonForm newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange}/>
      </form>
      <h2>Numbers</h2>
      <Persons personsToShow={personsToShow} />
    </div>
  )

}

export default App