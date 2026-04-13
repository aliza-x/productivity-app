import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [category, setCategory] = useState("Study");
  const [darkMode, setDarkMode] = useState(false);

  // Load tasks
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.log("Error loading tasks");
      }
    }
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task !== "") {
      setTasks([...tasks, { text: task, done: false, category }]);
      setTask("");
    }
  };

  const deleteTask = (indexToDelete) => {
    const newTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(newTasks);
  };

  const toggleTask = (indexToToggle) => {
    const newTasks = tasks.map((t, index) =>
      index === indexToToggle ? { ...t, done: !t.done } : t
    );
    setTasks(newTasks);
  };

  // Progress calculation
  const completedTasks = tasks.filter((t) => t.done).length;
  const totalTasks = tasks.length;
  const progress = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        fontFamily: "Arial",
        background: darkMode ? "#1e1e1e" : "#fff",
        color: darkMode ? "#fff" : "#000",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h1>✨ My Productivity App</h1>

      {/* Dark Mode Toggle */}
      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Progress Bar */}
      <div style={{ marginTop: "15px", marginBottom: "20px" }}>
        <p>
          Progress: {completedTasks} / {totalTasks} (
          {Math.round(progress)}%)
        </p>

        <div
          style={{
            height: "10px",
            background: "#ddd",
            borderRadius: "5px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "green",
            }}
          ></div>
        </div>
      </div>

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ marginBottom: "10px", padding: "5px" }}
      >
        <option>Study</option>
        <option>Gym</option>
        <option>Personal</option>
      </select>

      {/* Input */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task"
          style={{ flex: 1, padding: "8px" }}
        />

        <button onClick={addTask}>Add</button>
      </div>

      {/* Tasks */}
      <ul style={{ marginTop: "20px" }}>
        {tasks.map((t, index) => (
          <li
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "8px",
              marginBottom: "5px",
              background: darkMode ? "#333" : "#f2f2f2",
              textDecoration: t.done ? "line-through" : "none",
            }}
          >
            <div>
              <strong>[{t.category}]</strong> {t.text}
            </div>

            <div style={{ display: "flex", gap: "5px" }}>
              <button onClick={() => toggleTask(index)}>
                {t.done ? "Undo" : "Completed"}
              </button>

              <button onClick={() => deleteTask(index)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;