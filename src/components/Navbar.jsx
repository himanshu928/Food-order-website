import React from 'react'
import './Navbar.css'
import logoImage from '../assets/newLogo.png'


function Navbar(elements) {
  return (
    <>
<nav className="navbar navbar-expand-lg  " id='displayFlex'>
  <div className="container-fluid">
    <img className="navbar-brand" href="#" src={logoImage} width="140px"/>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active custom" aria-current="page" href="#">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link active custom" href="#">About</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle active custom" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Recipe
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Indian</a></li>
            <li><a className="dropdown-item" href="#">Chinese</a></li>
            <li><hr className="dropdown-divider" /></li>
            <li><a className="dropdown-item" href="#"> <i class="fa-solid fa-magnifying-glass custom"></i> Search  </a></li>
          </ul>
        </li>
        <li className="nav-item">
          <a className="nav-link active" >Menu</a>
        </li>
      </ul>
      <form className="d-flex" role="search">
        <div style={{display: 'flex', alignItems: 'center', backgroundColor: 'white', borderRadius: '5px', marginRight: '10px'}}>
        <i class="fa-solid fa-magnifying-glass" style={{color:"black",marginLeft:"10px"}}></i>
        <input className="form-control me-2" style={{border:"none",}} type="search" placeholder="Search" aria-label="Search"/>
        </div>
        <button className="btn btn-outline-success custom" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
    </>
  )
}

export default Navbar
