import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <div>
        <span>🏡 Rural Essentials</span>
        <br></br>
        <br></br>
        <ul>
          <li><Link to="/">Home</Link></li>
           <li><Link to="/signup">Signup</Link></li>
           <li><Link to="/login">Login</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          
         
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
