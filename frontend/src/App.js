import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Tasklist from './components/Tasklist';
import Addtask from './components/Addtask';

import Home from './Home'; // Optional
function App() {
  return (
    <Router>
      <div className="App">
        <nav style={{ marginBottom: "20px", padding: "10px", backgroundColor: "#333" }}>
          <Link to="/" style={linkStyle}>Home</Link> |{" "}
          <Link to="/add" style={linkStyle}>Add Task</Link> |{" "}
          <Link to="/tasks" style={linkStyle}>View Tasks</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<Addtask />} />
          <Route path="/tasks" element={<Tasklist />} />
        </Routes>
      </div>
    </Router>
  );
}

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  margin: '0 10px'
};

export default App;
