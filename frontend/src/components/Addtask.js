import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Addtask() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      title: title,
      description: description,
      completed: completed
    };

    axios.post('http://127.0.0.1:8000/api/tasks/', newTask)
      .then(response => {
        alert("Task added successfully!");
        navigate('/tasks'); // Redirect to task list
      })
      .catch(error => {
        console.error("Error adding task:", error);
        alert("Error adding task.");
      });
  };

  return (
    <div style={formContainer}>
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit}>
        <div style={formField}>
          <label>Title:</label><br />
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>

        <div style={formField}>
          <label>Description:</label><br />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div>

        <div style={formField}>
          <label>
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
            />
            Completed
          </label>
        </div>

        <button type="submit" style={submitButton}>Add Task</button>
      </form>
    </div>
  );
}

const formContainer = {
  maxWidth: '400px',
  margin: 'auto',
  padding: '20px',
  border: '1px solid #ccc',
  borderRadius: '10px'
};

const formField = {
  marginBottom: '15px'
};

const submitButton = {
  padding: '8px 16px',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  borderRadius: '5px'
};

export default Addtask;
