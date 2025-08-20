import React from 'react'
import myprofile from './assets/ProfessionalImage.jpg'

import { useNavigate } from "react-router-dom";
function Home() {

  const navigate = useNavigate();
  return (
    <>
      <div className="home-container">
        <div className="home-content">
          <h1>Hello, I’m Ramya</h1>
          <h3>A passionate Java Full-Stack Developer with expertise in React, Spring Boot, and MySQL.</h3>
          <h5>I create clean, user-friendly, and scalable web applications that make a difference.
            Let’s build something amazing together!</h5>
          <button onClick={()=>{navigate('/contact')}}>Contact</button>
        </div>
        <div className="home-profile">
          <img src={myprofile} alt="My Profile" />
        </div>
      </div>
    </>
  )
}

export default Home