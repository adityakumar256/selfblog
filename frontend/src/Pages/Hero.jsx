import React from 'react'
import imge from "../assets/hero.png"
import "./pages.css"
function Hero() {
  return (
 <div className="full">
  <div className="left">
    <img src={imge} alt="hero"/>
  </div>

  <div className="right">

    <h3>
      Welcome to our blog website, where ideas come alive through insightful articles, creative stories, and the latest trends in technology and innovation. Explore engaging content designed to inspire, inform, and help you grow every day. Whether you’re here to learn something new or simply enjoy reading, there’s always something interesting waiting for you.
    </h3>
  </div>
 </div>
  )
}

export default Hero