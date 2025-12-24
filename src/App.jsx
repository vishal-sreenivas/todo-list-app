import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>📝 To-Do List</h2>

        {/* Input Section */}
        <div style={styles.inputGroup}>
          <input
            style={styles.input}
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="What do you need to do?"
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button style={styles.addBtn} onClick={addTask}>
            Add
          </button>
        </div>

        {/* Task List */}
        <ul style={styles.list}>
          {tasks.map((item, index) => (
            <li key={index} style={styles.listItem}>
              <span>{item}</span>
              <button
                style={styles.deleteBtn}
                onClick={() => deleteTask(index)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && (
          <p style={styles.empty}>No tasks yet 👌</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#eef2f7",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Inter, Arial, sans-serif",
  },

  card: {
    width: "380px",
    backgroundColor: "#ffffff",
    padding: "24px",
    borderRadius: "14px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
  },

  inputGroup: {
    display: "flex",
    gap: "10px",
  },

  input: {
    flex: 1,
    padding: "10px 12px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    outline: "none",
  },

  addBtn: {
    padding: "10px 16px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    cursor: "pointer",
  },

  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  },

  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 12px",
    backgroundColor: "#193d62ff",
    borderRadius: "8px",
    marginBottom: "8px",
    fontSize: "14px",
  },

  deleteBtn: {
    border: "none",
    background: "transparent",
    color: "#ef4444",
    fontSize: "16px",
    cursor: "pointer",
  },

  empty: {
    textAlign: "center",
    color: "#64748b",
    marginTop: "20px",
    fontSize: "14px",
  },
};

export default App;
