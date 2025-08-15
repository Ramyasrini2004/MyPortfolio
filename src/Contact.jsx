import React from 'react'

export default function Contact() {
  return (
    <div className="contact-container">
      {/* LEFT */}
      <div className="contact-info">
        <h2>Contact <span>Me</span></h2>
        <h4>Let's Work Together</h4>
        <p>
          Feel free to reach out for collaborations or just a friendly hello.
          Your ideas matter, and I’d be happy to bring them to life.
        </p>

        <div className="info-item">
          <div className="icon-placeholder"><i className="fa-solid fa-envelope"></i></div>
          <span>ramyasrinivasan103@gmail.com</span>
        </div>

        <div className="info-item">
          <div className="icon-placeholder"><i className="fa-solid fa-phone-volume"></i></div>
          <span>8072167218</span>
        </div>

      </div>

      {/* RIGHT */}
      <div className="contact-form">
        <form>
          <input type="text" placeholder="Enter Your Name" />
          <input type="email" placeholder="Enter Your Email" />
          <input type="text" placeholder="Enter Your Subject" />
          <textarea placeholder="Enter Your Message"></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}
