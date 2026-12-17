import React from "react";
import ReactDOM from "react-dom/client";
import { useState, useEffect } from "react";
import "./styles.css";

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
    <div className="app">
      <h1>My Habits</h1>

      <div className="add-habit">
        <input
          placeholder="New habit..."
          value={newHabit}
          onChange={(event) => setNewHabit(event.target.value)}
        />
        <button onClick={addHabit}>Add Habit</button>
      </div>

      <ul className="habit-list">
        {habits.map((habit) => (
          <li key={habit.name} className="habit">
            <div className="habit-info">
              <span className="habit-name">{habit.name}</span>
              <span className="habit-count">
                Completed {habit.completedDates.length}{" "}
                {habit.completedDates.length === 1 ? "time" : "times"}
              </span>
            </div>

            {habit.completedDates.includes(today) && (
              <span className="done-badge">✓ Done today</span>
            )}

            <div className="habit-actions">
              <button className="btn-done" onClick={() => markDone(habit.name)}>
                Done Today
              </button>
              <button
                className="btn-delete"
                onClick={() => deleteHabit(habit.name)}
              >
                Delete
              </button>
            </div>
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
