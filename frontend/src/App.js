import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]); 
  const [input, setInput] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!input.trim()) return; 
    try {
      const res = await axios.post('http://localhost:5000/api/tasks', { title: input });
      setTasks([...tasks, res.data]); 
      setInput('');
    } catch (err) {
      alert("Task could not be added");
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      setTasks(tasks.filter(task => task._id !== id)); // UI se turant hatata hai
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const toggleComplete = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "Pending" ? "Completed" : "Pending";
      const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, { status: newStatus });
      setTasks(tasks.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="App-container">
      <header>
        <h1 className="glow-text">🚀 TO-DO List </h1>
        <p>Made Using React, Nodejs Or MongoDB</p>
      </header>

      <div className="input-group">
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          onKeyPress={handleKeyPress}
          placeholder="Add a new mission..." 
          autoFocus
        />
        <button className="add-btn" onClick={addTask}>Add Task</button>
      </div>

      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="empty-state">No tasks yet. Start now!</div>
        ) : (
          tasks.map(task => (
            <div key={task._id} className={`task-item ${task.status === 'Completed' ? 'is-completed' : ''}`}>
              <div className="task-info" onClick={() => toggleComplete(task._id, task.status)}>
                {}
                <div className={`status-dot ${task.status}`}></div>
                <span className="task-text">{task.title}</span>
              </div>
              <button className="delete-icon-btn" onClick={() => deleteTask(task._id)} title="Remove Task">
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {tasks.length > 0 && (
        <footer className="stats-footer">
          <span>Total: <b>{tasks.length}</b></span>
          <span>Completed: <b>{tasks.filter(t => t.status === 'Completed').length}</b></span>
        </footer>
      )}
    </div>
  );
}

export default App;