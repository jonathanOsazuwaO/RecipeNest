import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

// Login page - publicly accessible
// Allows existing chefs to login and receive a JWT token
function Login() {
  const navigate = useNavigate();

  // State to store the form input values
  const [form, setForm] = useState({ email: '', password: '' });

  // State to store any error messages to display to the user
  const [error, setError] = useState('');

  // Handles input changes for all form fields
  // Uses the field name attribute to update the correct state property
  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handles form submission
  // Sends a POST request to the login endpoint with the chef's credentials
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // POST credentials to the ASP.NET Core login endpoint
      const res = await axios.post('http://localhost:5003/api/Auth/login', form);

      // Store the JWT token and chef details in localStorage
      // These are used for authentication on subsequent protected requests
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('chefId', res.data.chefId);
      localStorage.setItem('name', res.data.name);

      // Redirect to dashboard after successful login
      navigate('/dashboard');
    } catch (err) {
      // Show error message if credentials are invalid
      setError('Invalid email or password');
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>🍳 Welcome Back</h2>
        <p style={styles.subtitle}>Login to your RecipeNest account</p>

        {/* Display error message if login fails */}
        {error && <p className="error">{error}</p>}

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="your@email.com"
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Your password"
        />

        <button onClick={handleSubmit} style={styles.btn}>Login</button>

        {/* Link to registration page for users without an account */}
        <p style={styles.register}>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '50px',
  },
  card: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '450px',
  },
  title: {
    textAlign: 'center',
    marginBottom: '5px',
  },
  subtitle: {
    textAlign: 'center',
    color: '#888',
    marginBottom: '25px',
  },
  btn: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#e07b39',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
  },
  register: {
    textAlign: 'center',
    marginTop: '20px',
    color: '#555',
  }
};

export default Login;