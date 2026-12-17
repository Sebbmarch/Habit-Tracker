import React from "react";
import ReactDOM from "react-dom/client";
import { useState, useEffect } from "react";

function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved
      ? JSON.parse(saved)
      : [
          { name: "Drink Water", completedDates: [] },
          { name: "Exercise", completedDates: [] },
          { name: "Code", completedDates: [] },
          { name: "Stick to Budget", completedDates: [] },
        ];
  });

  const [newHabit, setNewHabit] = useState("");
  const today = new Date().toLocaleDateString("en-CA");

  const addHabit = () => {
    const name = newHabit.trim();
    if (name === "") {
      return;
    }

    const habitExists = habits.some(
      (habit) => habit.name.toLowerCase() === name.toLowerCase(),
    );

    if (habitExists) {
      return;
    }

    setHabits([...habits, { name: newHabit, completedDates: [] }]);
    setNewHabit("");
  };
  const deleteHabit = (habitToDelete) => {
    setHabits(habits.filter((habit) => habit.name !== habitToDelete));
  };
  const markDone = (habitName) => {
    setHabits(
      habits.map((habit) => {
        if (habit.name === habitName && !habit.completedDates.includes(today)) {
          return { ...habit, completedDates: [...habit.completedDates, today] };
        }
        return habit;
      }),
    );
  };

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  return (
    <div>
      <h1>My Habits</h1>
      <input
        value={newHabit}
        onChange={(event) => setNewHabit(event.target.value)}
      ></input>
      <button onClick={addHabit}>Add Habit</button>
      <ul>
        {habits.map((habit) => (
          <li key={habit.name}>
            {habit.name}
            {habit.completedDates.includes(today) && <span> ✓ Done today</span>}
            <span>
              {" "}
              Completed {habit.completedDates.length}{" "}
              {habit.completedDates.length === 1 ? "time" : "times"}
            </span>
            <button onClick={() => deleteHabit(habit.name)}>Delete</button>
            <button onClick={() => markDone(habit.name)}>Done Today</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
