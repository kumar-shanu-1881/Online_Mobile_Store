// components/Home.jsx
import React from 'react';
import './Home.css'; // Import the CSS file

const Home = () => {
  return (
    <div className="container">
      {/* Header Section */}
      <div className="header">
        <ul>
          <li>
            <img src="/images/logo.jpeg" alt="Company Logo" />
          </li>
          <li><input type="text" placeholder='Search your dream Smartphone'></input></li>
          <li>
            <a href="/Shop" className="button">Shop Now</a>
          </li>
          <li>
            <a href="/contact" className="button">Contact Us</a>
          </li>
        </ul>
      </div>
      <br></br>
      {/* Hero Section */}
      <section className="hero-section">
        <h1>Welcome to Mobile World!</h1>
        <p>Your one-stop destination for the latest smartphones and accessories.</p>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {/* Product 1 */}
          <div className="product-card">
            <img src="/images/galaxy z flip 4.webp" alt="Smartphone 1" />
            <h3>Samsung Galaxy z Flip 4</h3>
            <p>Latest model with advanced features.</p>
            <a href="/product/x" className="button">View Details</a>
          </div>

          {/* Product 2 */}
          <div className="product-card">
            <img src="/images/iphone 16.jpg" alt="Smartphone 2" />
            <h3>Iphone 16</h3>
            <p>High performance With Apple Intelliigence ,Secure your Every Data With Apple.</p>
            <a href="/product/y" className="button">View Details</a>
          </div>

          {/* Product 3 */}
          <div className="product-card">
            <img src="/images/S25ultra.jpg" alt="Smartphone 3" />
            <h3>Samsunf Galaxy S25 ULTRA</h3>
            <p>Elegant design with cutting-edge technology.</p>
            <a href="/product/z" className="button">View Details</a>
          </div>

          {/* Product 4 */}
          <div className="product-card">
            <img src="/images/S24Ulttra.webp" alt="Smartphone 4" />
            <h3>Samsung S24Ultra </h3>
            <p>Perfect for gaming and multitasking , Zoom Beyond your Eyes.</p>
            <a href="/product/a" className="button">View Details</a>
          </div>

          {/* Product 5 */}
          <div className="product-card">
            <img src="/images/galaxy zfold 7 ultra.jpg" alt="Smartphone 5" />
            <h3>Samsung Galaxy Z Fold 7 Ultra</h3>
            <p>Fold your Limitless Experience With Long-lasting battery and fast charging.</p>
            <a href="/product/b" className="button">View Details</a>
          </div>

          {/* Product 6 */}
          <div className="product-card">
            <img src="/images/pocox7pro.webp" alt="Smartphone 6" />
            <h3>Poco X7 pro 5G</h3>
            <p>Ultra-slim design with a stunning display.</p>
            <a href="/product/c" className="button">View Details</a>
          </div>
          {/* Product 7 */}
          <div className="product-card">
            <img src="/images/realme 14 pro.webp" alt="Smartphone 6" />
            <h3>Realme futura 5G</h3>
            <p>Review The Futuristic Design</p>
            <a href="/product/c" className="button">View Details</a>
          </div>
          {/* Product 8 */}
          <div className="product-card">
            <img src="/images/pocox6ppro.webp" alt="Smartphone 6" />
            <h3>Poco X 6 Pro 5G</h3>
            <p>The super Long lasting battery</p>
            <a href="/product/c" className="button">View Details</a>
          </div>
          {/* Product 9 */}
          <div className="product-card">
            <img src="/images/realme c65.webp" alt="Smartphone 6" />
            <h3>Realme C 65 5G</h3>
            <p>A Best Budget friendly Phone</p>
            <a href="/product/c" className="button">View Details</a>
          </div>
          {/* Product 10 */}
          <div className="product-card">
            <img src="/images/google pixel 9.webp" alt="Smartphone 6" />
            <h3>Google Pixel 9</h3>
            <p>Dive Into the Android World with Google</p>
            <a href="/product/c" className="button">View Details</a>
          </div>
        </div>
      </section>

      {/* Promotions Section */}
      <section className="promotions">
        <h2>Special Offers</h2>
        <div className="promo-banner">
          <img src="/images/mobile.png"  />
          <p>Get up to 20% off on selected models!</p>
          <a href="/promotions" className="button">Learn More</a>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <h2>Have Questions?</h2>
        <p>Our team is here to help you with any inquiries.</p>
        <a href="/contact" className="button">Get in Touch</a>
      </section>
    </div>
  );
};

export default Home;