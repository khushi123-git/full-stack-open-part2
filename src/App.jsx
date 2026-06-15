import { useState } from 'react'

const Filter = ({ filter, handleFilterChange }) => {
  return (
    <p>
      filter shown with
      <input
        value={filter}
        onChange={handleFilterChange}
      />
    </p>
  )
}

const PersonForm=({addPerson,newName,handleNameChange,newNumber,handleNumberChange}) =>{
  return(
    <form onSubmit={addPerson}>
        <div>
          name: <input 
            value={newName} 
            onChange={handleNameChange} 
          />
        </div>

        <div>
          number: <input 
            value={newNumber} 
            onChange={handleNumberChange} 
          />
        </div>

        <div>
          <button type="submit">add</button>
        </div>
    </form>
  )
}

const Persons=({persons,filter}) => {
  return(
    <>
      {
        persons
          .filter(person => person.name.toLowerCase().includes(filter.toLowerCase()))
          .map(person => <div key={person.name}>
            {person.name} : {person.number}</div>
        )
      }
    </>
  )
}

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456'},
    { name: 'Ada Lovelace', number: '39-44-5323523'},
    { name: 'Dan Abramov', number: '12-43-234345'},
    { name: 'Mary Poppendieck', number: '39-23-6423122'}
  ]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] =useState('')
  const [filter, setFilter]=useState('')

  const addPerson = (event) => {
    event.preventDefault()
    if(persons.some(person => person.name===newName)){
      alert(`${newName} is already added to the phonebook`)
      return
    }
    const personObject={
      name:newName,
      number:newNumber
    } 
    setPersons(persons.concat(personObject))
    setNewName('')
    setNewNumber('')
  }

  const handleFilterChange = (event) => {
    setFilter(event.target.value)
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter 
        filter={filter} 
        handleFilterChange={handleFilterChange} 
      />
      <h3>add a new</h3>
      <PersonForm 
        addPerson={addPerson}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange} />
      <h3>Numbers</h3>
      <Persons persons={persons} filter={filter} />
    </div>
  )
}

export default App