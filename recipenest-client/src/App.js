import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Component imports
import Navbar from './components/Navbar';

// Page imports
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import RecipeDetail from './pages/RecipeDetail';
import AddRecipe from './pages/AddRecipe';

import './App.css';

// App.js is the root component of the React application
// It sets up React Router for client-side navigation between pages
// The Navbar is rendered on every page as it sits outside the Routes
function App() {
  return (
    // BrowserRouter enables client-side routing using the HTML5 history API
    // Page transitions happen without full page reloads
    <Router>
      {/* Navbar is outside Routes so it appears on every page */}
      <Navbar />

      <div className="container">
        {/* Routes defines all the available pages and their URL paths */}
        <Routes>
          {/* Public routes - accessible without logging in */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />

          {/* Protected routes - Dashboard and AddRecipe redirect to
              login if no JWT token is found in localStorage */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-recipe" element={<AddRecipe />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;