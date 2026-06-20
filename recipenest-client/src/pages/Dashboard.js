import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

// Dashboard page - only accessible to logged in chefs
// Displays all recipes created by the currently logged in chef
function Dashboard() {
  const navigate = useNavigate();

  // State to store the logged in chef's recipes
  const [recipes, setRecipes] = useState([]);

  // Retrieve authentication data from localStorage
  const chefId = localStorage.getItem('chefId');
  const token = localStorage.getItem('token');
  const name = localStorage.getItem('name');

  useEffect(() => {
    // Redirect to login if no JWT token found in localStorage
    // This prevents unauthenticated users from accessing the dashboard
    if (!token) {
      navigate('/login');
      return;
    }

    // Fetch all recipes from the API then filter by the logged in chef's ID
    // This ensures the dashboard only shows the chef's own recipes
    axios.get('http://localhost:5003/api/Recipes')
      .then(res => {
        // Filter recipes client-side using the chef's ID from localStorage
        const myRecipes = res.data.filter(r => r.chefId === parseInt(chefId));
        setRecipes(myRecipes);
      })
      .catch(err => console.error(err));
  }, []); // Empty dependency array - only runs once when component mounts

  // Handles deleting a recipe
  // Sends a DELETE request to the API with the JWT token in the header
  const handleDelete = async (id) => {
    // Confirm before deleting to prevent accidental deletions
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;

    try {
      // Include JWT token in Authorization header - required for protected endpoints
      await axios.delete(`http://localhost:5003/api/Recipes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Remove the deleted recipe from state without refetching from the API
      setRecipes(recipes.filter(r => r.id !== id));
    } catch (err) {
      alert('Failed to delete recipe');
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <h2>👨‍🍳 Welcome, {name}!</h2>
        {/* Link to add recipe page */}
        <Link to="/add-recipe" style={styles.addBtn}>+ Add New Recipe</Link>
      </div>

      <h3 style={styles.subheading}>Your Recipes ({recipes.length})</h3>

      {/* Show empty state message if chef has no recipes yet */}
      {recipes.length === 0 ? (
        <div style={styles.empty}>
          <p>You haven't added any recipes yet.</p>
          <Link to="/add-recipe" style={styles.addBtn}>Add your first recipe</Link>
        </div>
      ) : (
        // Render recipe cards in a responsive grid layout
        <div style={styles.grid}>
          {recipes.map(recipe => (
            <div key={recipe.id} style={styles.card}>
              {/* Only render image if an imageUrl was provided */}
              {recipe.imageUrl && (
                <img src={recipe.imageUrl} alt={recipe.title} style={styles.img} />
              )}
              <div style={styles.cardBody}>
                <span style={styles.category}>{recipe.category}</span>
                <h3>{recipe.title}</h3>
                {/* Truncate description to 80 characters for card preview */}
                <p>{recipe.description.substring(0, 80)}...</p>
                <div style={styles.actions}>
                  <Link to={`/recipe/${recipe.id}`} style={styles.viewBtn}>View</Link>
                  {/* Delete button triggers handleDelete with the recipe ID */}
                  <button
                    onClick={() => handleDelete(recipe.id)}
                    style={styles.deleteBtn}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  subheading: {
    marginBottom: '20px',
    color: '#555',
  },
  addBtn: {
    backgroundColor: '#e07b39',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  img: {
    width: '100%',
    height: '160px',
    objectFit: 'cover',
  },
  cardBody: {
    padding: '15px',
  },
  category: {
    backgroundColor: '#e07b39',
    color: 'white',
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '12px',
  },
  actions: {
    display: 'flex',
    gap: '10px',
    marginTop: '15px',
  },
  viewBtn: {
    backgroundColor: '#2c2c2c',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  deleteBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    marginTop: '50px',
    color: '#888',
  }
};

export default Dashboard;