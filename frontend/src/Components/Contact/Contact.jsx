import React from 'react'
import './Contact.css'
import emailjs from "emailjs-com";
const Contact = () => {
  function sendEmail(e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_s4h6j7t",   // from EmailJS
    "template_i7cvkt6",  // from EmailJS
    e.target,
    "WydovxoJDM0j1a_YM"    // from EmailJS
  ).then(
    (result) => {
      console.log(result.text);
      alert("✅ Message sent successfully!");
    },
    (error) => {
      console.log(error.text);
      alert("❌ Failed to send message. Please try again.");
    }
  );

  e.target.reset();
}
  return (
  
    <section className="contact" id="contact">
       <div className="max-width">
    <h2 className="title">Contact me</h2>
    <div className="contact-content">
      <div className="column left">
        <div className="text">Contact</div>
        <div className="icons">
          <div className="row">
            <i className="fas fa-user"></i>
            <div className="info">
              <div className="head">Name</div>
              <div className="sub-title">Abinesh</div>
            </div>
          </div>
          <div className="row">
            <i className="fas fa-map-marker-alt"></i>
            <div className="info">
              <div className="head">Address</div>
              <div className="sub-title">TamilNadu, India</div>
            </div>
          </div>
          <div className="row">
            <i className="fas fa-envelope"></i>
            <div className="info">
              <div className="head">Email</div>
              <div className="sub-title">abinesh7318@gmail.com</div>
            </div>
          </div>
        </div>
        
      </div>
      <div>
         <h3 className="reachout-title">Let’s Connect</h3>
    <p className="reachout-text">
    Have a question, need support, or want to collaborate?  
              Use the form below to get in touch with us directly.
</p>
  <form className='contactform' onSubmit={sendEmail}>
    <div className="input-group">
    <i className="fas fa-user"></i>
    <input
      type="text"
      name="name"
      className="name"
      placeholder="Your Name"
      required
    />
  </div>

  <div className="input-group">
    <i className="fas fa-envelope"></i>
    <input
      type="email"
      name="email"
      className="email"
      placeholder="Your Email"
      required
    />
  </div>

  <div className="input-group textarea-group">
    <i className="fas fa-comment"></i>
    <textarea
      name="message"
      className="msg"
      rows="6"
      placeholder="Type your message..."
      required
    ></textarea>
  </div>
     <button type='Submit' className='sumbitbtn'>Send</button>
  </form>
      </div>
    </div>
  </div>

 
</section>

  )
}

export default Contact