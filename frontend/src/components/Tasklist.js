import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Tasklist() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/tasks/')
      .then((response) => {
        setTasks(response.data);
      })
      .catch((error) => {
        console.error("Error fetching tasks:", error);
      });
  }, []);

  return (
    <div>
      <h2>Task List</h2>
      {tasks.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              <strong>{task.title}</strong> - {task.description} [{task.completed ? '✔️ Done' : '⏳ Pending'}]
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Tasklist;
