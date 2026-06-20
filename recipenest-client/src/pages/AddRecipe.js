import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// AddRecipe page - only accessible to logged in chefs
// Provides a form for creating a new recipe
function AddRecipe() {
  const navigate = useNavigate();

  // Retrieve the JWT token from localStorage for the protected API request
  const token = localStorage.getItem('token');

  // State to store any error messages to display to the user
  const [error, setError] = useState('');

  // State to store the form input values
  // All fields initialised as empty strings
  const [form, setForm] = useState({
    title: '',
    description: '',
    ingredients: '',
    instructions: '',
    category: '',
    imageUrl: ''
  });

  // Handles input changes for all form fields
  // Uses the field name attribute to update the correct state property
  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handles form submission
  // Sends a POST request to the API with the JWT token in the header
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // POST to the protected /api/Recipes endpoint
      // The JWT token is included in the Authorization header
      // The API extracts the chef's ID from the token to link the recipe
      await axios.post('http://localhost:5003/api/Recipes', form, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Redirect to dashboard after successful recipe creation
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to add recipe. Make sure you are logged in.');
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>🍽️ Add New Recipe</h2>

        {/* Display error message if the API request fails */}
        {error && <p className="error">{error}</p>}

        <label>Recipe Title</label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Spaghetti Carbonara"
        />

        {/* Category dropdown - predefined options for consistency */}
        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="">Select a category</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Lunch">Lunch</option>
          <option value="Dinner">Dinner</option>
          <option value="Dessert">Dessert</option>
          <option value="Snack">Snack</option>
          <option value="Vegan">Vegan</option>
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Brief description of your recipe..."
          rows="3"
        />

        {/* Ingredients stored as one per line for easy display on detail page */}
        <label>Ingredients (one per line)</label>
        <textarea
          name="ingredients"
          value={form.ingredients}
          onChange={handleChange}
          placeholder="200g pasta&#10;2 eggs&#10;100g pancetta"
          rows="5"
        />

        <label>Instructions</label>
        <textarea
          name="instructions"
          value={form.instructions}
          onChange={handleChange}
          placeholder="Step by step instructions..."
          rows="6"
        />

        {/* Image URL is optional - the detail page handles the case where it is empty */}
        <label>Image URL (optional)</label>
        <input
          type="text"
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
        />

        <button onClick={handleSubmit} style={styles.btn}>Add Recipe</button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '30px',
  },
  card: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '600px',
  },
  title: {
    textAlign: 'center',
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
  }
};

export default AddRecipe;