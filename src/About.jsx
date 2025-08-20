import React from 'react'
import myprofile from './assets/ProfessionalImage.jpg'

function About() {
  return (
    <>
        <div className='about-container'>
            <div className="about-image">
                <img src={myprofile} alt="my profile" />
            </div>
            <div className="about-content">
                <h2>A Bit about me</h2>
                <p>I’m a passionate full-stack developer with a strong foundation in HTML, CSS, JavaScript, and React for building engaging, user-friendly interfaces, and MySQL, Spring Boot for creating robust, scalable back-end systems. I enjoy transforming ideas into reality through clean code, efficient logic, and creative problem-solving. Always eager to learn and adapt, I strive to build applications that not only work flawlessly but also deliver an excellent user experience.</p>
            </div>
        </div>
    </>
  )
}

export default About