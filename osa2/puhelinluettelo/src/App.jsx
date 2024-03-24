import { useState, useEffect } from 'react'
import personService from './services/persons'

const Person = ({ person, handleDeletePerson }) => {
  const deletebuttontext = "delete"

  return (
      <li>{person.name} {person.number} <button onClick={handleDeletePerson}>{deletebuttontext}</button></li>
  )
}

const Persons = ({ personsToShow, handleDeletePerson }) => {
  return personsToShow.map(person =>
    <Person key={person.name} person={person} handleDeletePerson={() => handleDeletePerson(person.id)} />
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

const Notification = ({ message, classname }) => {
  if (message === null) {
    return null
  }

  return (
    <div className={classname}>
      {message}
    </div>
  )
}

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')
  const [successState, setSuccessMessage] = useState({ message:null, msgTimeoutId:null})
  const [errorState, setErrorMessage] = useState({ message:null, msgTimeoutId:null})
  const setPersonsWithSort = (persons) => 
  {
    //Sort mutatoiva, tässä tapauksessa ok (?). Kopioiva versio -> toSorted
    persons.sort((a, b) => {
      const nameA = a.name.toUpperCase(); // ignore upper and lowercase
      const nameB = b.name.toUpperCase(); // ignore upper and lowercase
      if (nameA < nameB) {
        return -1;
      }
      if (nameA > nameB) {
        return 1;
      }
    
      // names must be equal
      return 0;
    })
    setPersons(persons)
  }

  useEffect(() => {
    personService
      .getAll()
      .then(initialPersons => {
        setPersonsWithSort(initialPersons)
      })
  }, [])

  const checkIfStringEmpty = (string) => !string || string.length === 0

  const addPerson = (event) => {
    event.preventDefault()

    if (checkIfStringEmpty(newName)) {
      alert(`Please add a name`);
      return
    }

    if (checkIfStringEmpty(newNumber)) {
      alert(`Please add a number`);
      return
    }

    var person = persons.find((person) => person.name === newName)
    
    if (person != undefined) {
      if (window.confirm(`${person.name} is already added to phonebook, replace the old number with new one?`)) {
        const personObject = {
          name: newName,
          number: newNumber
        }
        personService
          .update(person.id, personObject)
          .then(returnedPerson => {
            const newPersons = persons.filter(p => p.id !== person.id)
            //Push käsittääkseni ok koska taulukkoa ei ole vielä asetettu tilaan, ei tarvetta palauttaa uutta taulukkoa
            newPersons.push(returnedPerson)
            setPersonsWithSort(newPersons)
            setNewName('')
            setNewNumber('')
            showMessage(setSuccessMessage, `Changed number for ${returnedPerson.name}`, successState.msgTimeoutId)
          })
          .catch(error => {
            showMessage(setErrorMessage, `Information of ${person.name} has already been removed from server`, errorState.msgTimeoutId)
            setPersons(persons.filter(p => p.id !== person.id))
          })
    }
    } else {
      const personObject = {
        name: newName,
        number: newNumber
      }
    
      personService
      .create(personObject)
      .then(returnedPerson => {
        setPersonsWithSort(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')
        showMessage(setSuccessMessage, `Added ${returnedPerson.name}`, successState.msgTimeoutId)
      })
    }
  }

  const deletePerson = id => {
    const person = persons.find(p => p.id === id)
    if (window.confirm(`Delete ${person.name} ?`)) {
      personService
      .deleteObj(id)
      .then(() => {
        setPersons(persons.filter(p => p.id !== id))
        showMessage(setSuccessMessage, `Deleted ${person.name}`, successState.msgTimeoutId)
      })
      .catch(error => {
        showMessage(setErrorMessage, `Information of ${person.name} has already been removed from server`, errorState.msgTimeoutId)
        setPersons(persons.filter(p => p.id !== id))
      })
    }
  }

  const showMessage = (setState, message, timeoutId) => {
    console.log(timeoutId)
    clearTimeout(timeoutId)

    const newTimeoutId = setTimeout(() => {
      setState({ message:null, msgTimeoutId:null })
    }, 5000)

    setState(
      { 
        message:message, 
        msgTimeoutId:newTimeoutId
      }
    )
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
      <Notification message={successState.message} classname={"success"} />
      <Notification message={errorState.message} classname={"error"} />
      <Filter value={search} onChange={handleSearchChange}/>
      <h2>Add a new</h2>
      <form onSubmit={addPerson}>
        <PersonForm newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange}/>
      </form>
      <h2>Numbers</h2>
      <Persons personsToShow={personsToShow} handleDeletePerson={deletePerson} />
    </div>
  )

}

export default App