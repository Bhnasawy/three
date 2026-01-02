


import React from "react";
import {  NavLink } from 'react-router'
import './Navbar.css';


const Navbar = () =>{
return(
<>

<nav className="navbar bg-body-tertiary ">
  <div className="container-fluid">
   <span className="navbar-brand mb-0 h1 ">Shopping</span>
   <div>
     <NavLink to='/' className={({isActive})=> isActive ? "text-decoration-none ms-3 text-secondary fw-bolder text-dark" : "text-decoration-none ms-3 text-secondary fw-normal"} style={{ fontSize: '19px' }}>Home</NavLink>
    { localStorage.getItem("token")  && <NavLink to='/profile' className={({isActive})=> isActive ? "text-decoration-none ms-3 text-secondary fw-bolder text-dark" : "text-decoration-none ms-3 text-secondary fw-normal"} style={{ fontSize: '19px' }}>Profile</NavLink>}
    {!localStorage.getItem("token") && <NavLink to='/auth/login' className={({isActive})=> isActive ? "text-decoration-none ms-3 text-secondary fw-bolder text-dark" : "text-decoration-none ms-3 text-secondary fw-normal"} style={{ fontSize: '19px' }}>Login</NavLink>}


   </div>
  </div>
</nav>


</>
   )
}

export default Navbar



