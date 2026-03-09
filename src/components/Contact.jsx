// components/Contact.jsx
import React from 'react';
import './Contact.css'; // Import the CSS file

const Contact = () => {
  return (
    <div className="contact-container">
      {/* Contact Header */}
      <section className="contact-header">
        <h1>Contact Us</h1>
        <p>We're here to help! Reach out to us for any inquiries or feedback.</p>
      </section>

      {/* Contact Form */}
      <section className="contact-form">
        <h2>Send Us a Message</h2>
        <form>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Enter your name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Enter your email" required />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Enter your message" required></textarea>
          </div>
          <button type="submit" className="submit-button">Send Message</button>
        </form>
      </section>

      {/* Store Information */}
      <section className="store-info">
        <h2>Our Store Information</h2>
        <div className="info-grid">
          <div className="info-item">
            <h3>Address</h3>
            <p>123 Mobile Street, Tech City, TC 12345</p>
          </div>
          <div className="info-item">
            <h3>Phone</h3>
            <p>+1 (123) 456-7890</p>
          </div>
          <div className="info-item">
            <h3>Email</h3>
            <p>info@mobileworld.com</p>
          </div>
          <div className="info-item">
            <h3>Working Hours</h3>
            <p>Mon - Fri: 9:00 AM - 7:00 PM</p>
            <p>Sat - Sun: 10:00 AM - 5:00 PM</p>
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="map-section">
        <h2>Find Us on the Map</h2>
        <div className="map-container">
          <iframe
            title="Store Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093747!2d144.95373531531615!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577d6d2e0a4e3c1!2s123%20Mobile%20St%2C%20Tech%20City%20VIC%203000%2C%20Australia!5e0!3m2!1sen!2sus!4v1633023226785!5m2!1sen!2sus"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;