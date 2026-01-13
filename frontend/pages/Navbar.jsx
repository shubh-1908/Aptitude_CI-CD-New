import React from 'react'
import { Link } from 'react-router-dom'
import "./navbar.css";


const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <h2>Aptitude Test Portal</h2>
      <div>
        <Link to="/">Home</Link>
        {!user ? (
          <>
            <Link to="/login">Login</Link>
          </>
        ) : (
          <button onClick={onLogout}>Logout</button>
        )}
      </div>
    </nav>
  )
}

export default Navbar
