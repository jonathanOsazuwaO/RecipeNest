import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

// Home page - publicly accessible
// Displays all recipes fetched from the API with a real-time search feature
function Home() {
  // State to store all recipes fetched from the API
  const [recipes, setRecipes] = useState([]);
  // State to store the current search input value
  const [search, setSearch] = useState('');

  // useEffect runs once when the component mounts (page loads)
  // Fetches all recipes from the ASP.NET Core API
  useEffect(() => {
    axios.get('http://localhost:5003/api/Recipes')
      .then(res => setRecipes(res.data))
      .catch(err => console.error(err));
  }, []); // Empty dependency array means this only runs once on mount

  // Client-side filtering using JavaScript's filter and includes methods
  // Filters recipes by title or category based on the search input
  // This avoids making a new API call every time the user types
  const filtered = recipes.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase()) ||
    r.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={styles.hero}>
        <h1>🍳 Welcome to RecipeNest</h1>
        <p>Discover and share amazing recipes from talented chefs</p>
        {/* Search input - updates search state on every keystroke */}
        <input
          type="text"
          placeholder="Search recipes or categories..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.search}
        />
      </div>

      {/* Recipe grid - renders the filtered recipes as cards */}
      <div style={styles.grid}>
        {filtered.map(recipe => (
          <div key={recipe.id} style={styles.card}>
            {/* Only render the image if an imageUrl was provided */}
            {recipe.imageUrl && (
              <img src={recipe.imageUrl} alt={recipe.title} style={styles.img} />
            )}
            <div style={styles.cardBody}>
              <span style={styles.category}>{recipe.category}</span>
              <h3>{recipe.title}</h3>
              {/* Truncate description to 100 characters for the card preview */}
              <p>{recipe.description.substring(0, 100)}...</p>
              <p style={styles.chef}>By {recipe.chefName}</p>
              <Link to={`/recipe/${recipe.id}`} style={styles.btn}>View Recipe</Link>
            </div>
          </div>
        ))}
      </div>

      {/* Show message if no recipes match the search or none exist yet */}
      {filtered.length === 0 && (
        <p style={styles.empty}>No recipes found. Be the first to add one!</p>
      )}
    </div>
  );
}

const styles = {
  hero: {
    textAlign: 'center',
    padding: '50px 20px',
    backgroundColor: '#2c2c2c',
    color: 'white',
    marginBottom: '30px',
    borderRadius: '10px',
  },
  search: {
    width: '50%',
    padding: '12px',
    marginTop: '20px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '16px',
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
    height: '180px',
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
  chef: {
    color: '#888',
    fontSize: '14px',
    margin: '8px 0',
  },
  btn: {
    display: 'inline-block',
    marginTop: '10px',
    backgroundColor: '#e07b39',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: '50px',
    fontSize: '18px',
  }
};

export default Home;