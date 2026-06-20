import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Navbar component - displayed on every page
// Conditionally renders different links based on whether the user is logged in
function Navbar() {
  const navigate = useNavigate();

  // Check localStorage for a JWT token to determine if the user is logged in
  const isLoggedIn = localStorage.getItem('token');

  // Retrieve the chef's name from localStorage to display in the navbar
  const chefName = localStorage.getItem('name');

  // Handles logging out the chef
  // Clears all authentication data from localStorage and redirects to login
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('chefId');
    localStorage.removeItem('name');
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      {/* Logo - clicking takes the user back to the home page */}
      <Link to="/" style={styles.logo}>🍳 RecipeNest</Link>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>

        {/* Conditionally render links based on authentication state */}
        {isLoggedIn ? (
          <>
            {/* Authenticated users see Dashboard, Add Recipe, their name and Logout */}
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <Link to="/add-recipe" style={styles.link}>Add Recipe</Link>
            <span style={styles.name}>Hi, {chefName}!</span>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            {/* Unauthenticated users see Login and Register links */}
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: '#2c2c2c',
    padding: '15px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#e07b39',
    fontSize: '24px',
    fontWeight: 'bold',
    textDecoration: 'none',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '16px',
  },
  name: {
    color: '#e07b39',
    fontWeight: 'bold',
  },
  logoutBtn: {
    backgroundColor: '#e07b39',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  }
};

export default Navbar;