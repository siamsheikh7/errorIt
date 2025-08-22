import React, { useState } from 'react';
import './Navbar.css';
import { IoSearch } from "react-icons/io5";
import { Link } from 'react-router-dom';

const Navbar=()=> {
  const [menu, SetMenu] = useState('Home');
  return (
    <div>
        <header id="header" className="header d-flex align-items-center sticky-top">
    <div className="container position-relative d-flex align-items-center justify-content-between">

      <a href="#" className="logo d-flex align-items-center me-auto me-xl-0">
      
         <img src="assets/img/logo.png" alt=""/>
        <h1 className="sitename">errorIT</h1>
        <span>.</span>
      </a>

      <nav id="navmenu" className="navmenu">
        <ul>
          <li onClick={()=>{SetMenu("Home")}}><a href="#" className="active"><Link to='/'>Home</Link><br></br></a></li>
          <li onClick={()=>{SetMenu("Service")}}><a href="#"><Link to='/Service'>Our Services</Link></a></li>
          <li onClick={()=>{SetMenu("Project")}}><a href="#"><Link to='/Project'>Project</Link></a></li>
          <li onClick={()=>{SetMenu("About")}}><a href="#"><Link to='/About'>About</Link></a></li>
          <li onClick={()=>{SetMenu("Message")}}><a href="#"><Link to='/Message'>Message</Link></a></li>
          <li className="dropdown"><a href="#"><span>Pages</span> <i className="bi bi-chevron-down toggle-dropdown"></i></a>
            <ul>
              <li><a href="#">Blog</a></li>
              <li className="dropdown"><a href="#"><span>Order Details</span> <i className="bi bi-chevron-down toggle-dropdown"></i></a>
                <ul>
                  <li><a href="#">Deep Dropdown 1</a></li>
                  <li><a href="#">Deep Dropdown 2</a></li>
                  <li onClick={()=>{SetMenu("CheckOuts")}}><a href="#"><Link to='/CheckOuts'>Check out</Link></a></li>
                  <li><a href="#">Deep Dropdown 4</a></li>
                  <li><a href="#">Deep Dropdown 5</a></li>
                </ul>
              </li>
              <li><a href="#">Post</a></li>
              <li><a href="#">Dropdown 3</a></li>
              <li><a href="#">Dropdown 4</a></li>
            </ul>
          </li>
          <li onClick={()=>{SetMenu("Contact")}}><a href="#"><Link to='/Contact'>Contact</Link></a></li>
        </ul>
        <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
      </nav>
      
        

      <a className="btn-getstarted" href="#">Sign In </a>
      

    </div>
  </header>
 
     

    </div>
  )
}

export default Navbar;