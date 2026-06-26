import React from 'react';
import ReactDOM from 'react-dom/client';
import { useState, useEffect } from 'react';


function App() {
  const [habits, setHabits] =useState(() => {
    const saved = localStorage.getItem('habits')
    return saved ? JSON.parse(saved) : [
    { name: 'Drink Water', completedDates: []},
    { name: 'Exercise', completedDates: []},
    { name: 'Code', completedDates: []},
    { name: 'Stick to Budget', completedDates: []},
  ]
  })

 const [newHabit, setNewHabit] = useState('')

 const addHabit = () => {
  setHabits([...habits, newHabit]) 
  setNewHabit('')
}

const deleteHabit = (habitToDelete) => {
  setHabits(habits.filter(habit => habit !== habitToDelete))
}

useEffect(() => {
  localStorage.setItem('habits', JSON.stringify(habits))
}, [habits])

  return(
    <div>
      <h1>My Habits</h1>
      <input value= {newHabit} onChange = {event => setNewHabit(event.target.value)}></input>
      <button onClick={addHabit}>Add Habit</button>
      <ul>
        {habits.map(habit => (
          <li key={habit.name}>{habit.name} <button onClick={() => deleteHabit(habit.name)}>Delete</button></li>
        ))}
      </ul>
    </div>
    
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

