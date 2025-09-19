import React from 'react'
import { NavLink } from 'react-router-dom';
import '../css/header.css'
import Logo from '../assets/react.svg'


const Header = () => {
  return (
    <> 
            <ul>
            <li><NavLink to="/"><img src={Logo} alt="Logo" /></NavLink></li>
            <li><NavLink to="/" className="navlink">Home</NavLink></li>
            <li><NavLink to="/about" className="navlink">About</NavLink></li> 
            <li><NavLink to="/contact" className="navlink">Contact</NavLink></li>
            <li><NavLink to="/service" className="navlink">Service</NavLink></li>
            </ul>
    </>
  )
}

export default Header;