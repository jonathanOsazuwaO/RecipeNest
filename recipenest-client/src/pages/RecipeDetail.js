import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

// RecipeDetail page - publicly accessible
// Displays the full details of a single recipe fetched by its ID
function RecipeDetail() {
  // Extract the recipe ID from the URL parameters e.g. /recipe/3
  const { id } = useParams();
  const navigate = useNavigate();

  // State to store the fetched recipe data
  const [recipe, setRecipe] = useState(null);

  // Retrieve authentication data from localStorage
  // Used to determine if the delete button should be shown
  const token = localStorage.getItem('token');
  const chefId = localStorage.getItem('chefId');

  // useEffect runs once when the component mounts
  // Fetches the recipe from the API using the ID from the URL
  useEffect(() => {
    axios.get(`http://localhost:5003/api/Recipes/${id}`)
      .then(res => setRecipe(res.data))
      .catch(err => console.error(err));
  }, [id]); // Re-runs if the ID in the URL changes

  // Handles deleting the recipe
  // Only shown to the chef who created the recipe
  const handleDelete = async () => {
    // Confirm before deleting to prevent accidental deletions
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;

    try {
      // Send DELETE request with JWT token in Authorization header
      await axios.delete(`http://localhost:5003/api/Recipes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Redirect to dashboard after successful deletion
      navigate('/dashboard');
    } catch (err) {
      alert('Failed to delete recipe');
    }
  };

  // Show loading message while the API request is in progress
  if (!recipe) return <p style={styles.loading}>Loading recipe...</p>;

  // Split ingredients string by new line to render as a list
  // Ingredients are stored as one per line in the database
  const ingredientsList = recipe.ingredients.split('\n');

  return (
    <div style={styles.wrapper}>
      {/* Only render the image if an imageUrl was provided */}
      {recipe.imageUrl && (
        <img src={recipe.imageUrl} alt={recipe.title} style={styles.img} />
      )}

      <div style={styles.card}>
        {/* Category badge */}
        <span style={styles.category}>{recipe.category}</span>

        <h1 style={styles.title}>{recipe.title}</h1>

        {/* Chef name fetched via the API's eager loading of the Chef entity */}
        <p style={styles.chef}>By {recipe.chef?.name}</p>

        <p style={styles.description}>{recipe.description}</p>

        {/* Ingredients section - renders each ingredient as a list item */}
        <div style={styles.section}>
          <h3>🛒 Ingredients</h3>
          <ul>
            {ingredientsList.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>

        {/* Instructions section - preserves line breaks using whiteSpace pre-line */}
        <div style={styles.section}>
          <h3>📋 Instructions</h3>
          <p style={styles.instructions}>{recipe.instructions}</p>
        </div>

        {/* Delete button is only shown if the logged in chef owns this recipe
            Compares the chef's ID from localStorage with the recipe's chefId */}
        {chefId && parseInt(chefId) === recipe.chefId && (
          <button onClick={handleDelete} style={styles.deleteBtn}>
            Delete Recipe
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  img: {
    width: '100%',
    height: '350px',
    objectFit: 'cover',
    borderRadius: '10px',
    marginBottom: '20px',
  },
  card: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  category: {
    backgroundColor: '#e07b39',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '13px',
  },
  title: {
    marginTop: '15px',
    marginBottom: '5px',
  },
  chef: {
    color: '#888',
    marginBottom: '15px',
  },
  description: {
    fontSize: '16px',
    lineHeight: '1.6',
    marginBottom: '20px',
    color: '#555',
  },
  section: {
    marginBottom: '25px',
  },
  instructions: {
    fontSize: '15px',
    lineHeight: '1.8',
    color: '#444',
    // Preserves line breaks in the instructions text
    whiteSpace: 'pre-line',
  },
  deleteBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '15px',
  },
  loading: {
    textAlign: 'center',
    marginTop: '100px',
    fontSize: '18px',
    color: '#888',
  }
};

export default RecipeDetail;