import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

// Register page - publicly accessible
// Allows new chefs to create an account on RecipeNest
function Register() {
  const navigate = useNavigate();

  // State to store the form input values
  // All fields initialised as empty strings
  const [form, setForm] = useState({ name: '', email: '', password: '', bio: '' });

  // State to store error and success messages
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Handles input changes for all form fields
  // Uses the field name attribute to update the correct state property
  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handles form submission
  // Sends a POST request to the register endpoint with the chef's details
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // POST registration data to the ASP.NET Core register endpoint
      // The API checks for duplicate emails and hashes the password before saving
      await axios.post('http://localhost:5003/api/Auth/register', form);

      // Show success message and redirect to login after 2 seconds
      setSuccess('Registered successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      // Show error if registration fails e.g. duplicate email
      setError('Registration failed. Email may already be in use.');
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>🍳 Join RecipeNest</h2>
        <p style={styles.subtitle}>Create your chef account</p>

        {/* Display error or success messages based on API response */}
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Gordon Ramsay"
        />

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
          placeholder="Create a password"
        />

        {/* Bio is optional - gives context about the chef on their profile */}
        <label>Bio</label>
        <textarea
          name="bio"
          value={form.bio}
          onChange={handleChange}
          placeholder="Tell us about yourself as a chef..."
          rows="3"
        />

        <button onClick={handleSubmit} style={styles.btn}>Create Account</button>

        {/* Link to login page for chefs who already have an account */}
        <p style={styles.login}>
          Already have an account? <Link to="/login">Login here</Link>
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
  login: {
    textAlign: 'center',
    marginTop: '20px',
    color: '#555',
  }
};

export default Register;