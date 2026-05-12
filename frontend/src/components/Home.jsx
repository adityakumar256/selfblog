import React from 'react'
import Hero from '../Pages/Hero'
import Footer from './Footer'
function Home() {
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-warning">
  <div className="container-fluid">
    <a className="navbar-brand" href="/">Blogify</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="/about">AboutUs</a>
        </li>
         <li className="nav-item">
          <a className="nav-link" href="/newblog">Newblog</a>
        </li>
         <li className="nav-item">
          <a className="nav-link" href="/all">Allblog</a>
        </li>
         <li className="nav-item">
          <a className="nav-link" href="/login">Login</a>
        </li>
         <li className="nav-item">
          <a className="nav-link" href="/signup">Signup</a>
        </li>
      </ul>
      
        

    </div>
  </div>
</nav>
<Hero/>
<Footer/>
    </>
  )
}

export default Home