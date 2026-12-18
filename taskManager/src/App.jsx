
import './App.css';
import { useState, useEffect } from 'react';

function Header() {
  return <h1>Roman's Task Manager</h1>;
}

function Footer() {
  return (
    <div style={{
      color: 'white',
      textAlign: 'center',
      position: 'fixed',
      bottom: 0,
      left: 0,
      width: '100%'
    }}>
      <h6 style={{ margin: 0 }}>Created by Roman</h6>
    </div>
  );
}

// Authentication Component
function Auth({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

 
async function handleSubmit() {
  // Gmail validation
  const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  if (!gmailPattern.test(email.trim())) {
    alert('Please enter a valid Gmail address.');
    return;
  }
// Password validation
if (password.length < 8) {
  alert('Password must contain at least 8 characters.');
  return;
}

if (!/[A-Z]/.test(password)) {
  alert('Password must contain at least one uppercase letter.');
  return;
}

if (!/[a-z]/.test(password)) {
  alert('Password must contain at least one lowercase letter.');
  return;
}

if (!/[0-9]/.test(password)) {
  alert('Password must contain at least one number.');
  return;
}

  try {
    const endpoint = isSignup ? 'signup' : 'login';

    const response = await fetch(
      `http://localhost:5000/api/auth/${endpoint}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(
          isSignup
            ? { username, email: email.trim(), password }
            : { email: email.trim(), password }
        )
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    if (isSignup) {
      alert('Account created successfully! Please login.');
      setIsSignup(false);
      setPassword('');
      return;
    }

    localStorage.setItem('token', data.token);
    await onLogin();

  } catch (error) {
    console.log('Authentication error:', error);
    alert('Server connection failed.');
  }
}


  return (
    <div>
      <h2>{isSignup ? 'Create Account' : 'Login'}</h2>

      {isSignup && (
        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />
      )}

      <br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <br />

      <button onClick={handleSubmit}>
        {isSignup ? 'Sign Up' : 'Login'}
      </button>

      <p>
        {isSignup ? 'Already have an account?' : "Don't have an account?"}
        <button onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? 'Login' : 'Sign Up'}
        </button>
      </p>
    </div>
  );
}

// Task Component
function TaskItem({ task, onToggle, onDelete, onEdit }) {
  return (
    <div>
      <h3>{task.title}</h3>
      <p>{task.completed ? 'Completed' : 'Pending'}</p>
      <button onClick={onToggle}>
        {task.completed ? 'Mark Pending' : 'Mark Completed'}
      </button>
      <button onClick={onEdit}>Edit</button>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

// Main App
function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem('token'))
  );

  // Fetch tasks
  async function fetchTasks() {
    try {
      const token = localStorage.getItem('token');

      const response = await fetch('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (!response.ok) {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        setTasks([]);
        return false;
      }

      setTasks(data);
      return true;

    } catch (error) {
      console.log(error);
      return false;
    }
  }

  // Load tasks after refresh
  useEffect(() => {
    if (localStorage.getItem('token')) {
      fetchTasks();
    }
  }, []);

  // Login success
  async function handleLogin() {
    const success = await fetchTasks();

    if (success) {
      setIsLoggedIn(true);
    } else {
      localStorage.removeItem('token');
    }
  }

  // Logout
  function logout() {
    localStorage.removeItem('token');
    setTasks([]);
    setIsLoggedIn(false);
    setNewTask('');
  }

  // Add task
  async function addTask() {
    if (!newTask.trim()) return;

    try {
      const response = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ title: newTask.trim() })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setTasks(prev => [...prev, data]);
      setNewTask('');

    } catch (error) {
      console.log(error);
    }
  }

  // Edit task
  async function editTask(id) {
    const title = prompt('Enter updated task name:');
    if (!title?.trim()) return;

    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ title: title.trim() })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setTasks(prev => prev.map(task => task._id === id ? data : task));

    } catch (error) {
      console.log(error);
    }
  }

  // Delete task
  async function deleteTask(id) {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setTasks(prev => prev.filter(task => task._id !== id));

    } catch (error) {
      console.log(error);
    }
  }

  // Toggle task
  async function toggleTask(id) {
    const task = tasks.find(item => item._id === id);
    if (!task) return;

    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ completed: !task.completed })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setTasks(prev => prev.map(item => item._id === id ? data : item));

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="App">
      <Header />

      <main style={{ textAlign: 'center' }}>
        <p>Organize your work and track your progress.</p>

        {!isLoggedIn ? (
          <Auth onLogin={handleLogin} />
        ) : (
          <div>
            <h2>Welcome to your Task Manager!</h2>

            <button onClick={logout}>Logout</button>

            <br /><br />

            <input
              type="text"
              placeholder="Add new task"
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
            />

            <button onClick={addTask}>Add Task</button>

            {tasks.map(task => (
              <TaskItem
                key={task._id}
                task={task}
                onToggle={() => toggleTask(task._id)}
                onDelete={() => deleteTask(task._id)}
                onEdit={() => editTask(task._id)}
              />
            ))}

            {tasks.length === 0 && <p>No tasks yet. Add your first task!</p>}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
