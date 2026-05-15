import React from "react";
import "./Contact.css";
import Footer from "./Footer";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaTruck,
  FaMoneyBillWave,
  FaUndo,
  FaShieldAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <>
    <div className="contact-page">
      
      <div className="contact-hero">
        <div className="hero-left">
          <p className="breadcrumb">Home &gt; Contact Us</p>

          <h1>
            Contact <span>Us</span>
          </h1>

          <p className="hero-text">
            We'd love to hear from you!
          </p>

          <p className="hero-desc">
            Have a question, feedback, or need assistance? Our team is here
            to help you. Reach out to us using the form or any of the contact
            details below.
          </p>
        </div>

        <div className="hero-right">
          <img
            src="https://img.freepik.com/free-vector/contact-us-concept-illustration_114360-3147.jpg"
            alt="contact"
          />
        </div>
      </div>

      <div className="contact-container">

        <div className="contact-form">
          <h2>Send Us A Message</h2>

          <div className="line"></div>

          <div className="input-row">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
          </div>

          <input type="text" placeholder="Subject" />

          <textarea placeholder="Your Message"></textarea>

          <button>Send Message →</button>
        </div>

        <div className="contact-info">
          <h2>Contact Information</h2>

          <div className="line"></div>

          <div className="info-card">
            <FaMapMarkerAlt className="icon" />
            <div>
              <h4>Our Address</h4>
              <p>123 Commerce Street, Business Bay, New York, NY 10001</p>
            </div>
          </div>

          <div className="info-card">
            <FaPhoneAlt className="icon" />
            <div>
              <h4>Phone Number</h4>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>

          <div className="info-card">
            <FaEnvelope className="icon" />
            <div>
              <h4>Email Address</h4>
              <p>support@apmerce.com</p>
            </div>
          </div>

          <div className="info-card">
            <FaClock className="icon" />
            <div>
              <h4>Working Hours</h4>
              <p>Mon - Fri : 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="map-card">
          <img
            src="https://static0.anpoimages.com/wordpress/wp-content/uploads/2024/10/how-to-drop-a-pin-in-google-maps.png"
            alt="map"
          />

          <div className="map-content">
            <h3>Our Location</h3>
            <p>Visit our office. We'd love to meet you!</p>

            <button>Get Directions →</button>
          </div>
        </div>
      </div>

      <div className="features">
        <div className="feature-box">
          <FaTruck className="feature-icon" />
          <div>
            <h4>Free Shipping</h4>
            <p>On Orders Above $100</p>
          </div>
        </div>

        <div className="feature-box">
          <FaMoneyBillWave className="feature-icon" />
          <div>
            <h4>Cash On Delivery</h4>
            <p>Safe & Secure Payment</p>
          </div>
        </div>

        <div className="feature-box">
          <FaUndo className="feature-icon" />
          <div>
            <h4>7 Days Return</h4>
            <p>Easy Product Return Policy</p>
          </div>
        </div>

        <div className="feature-box">
          <FaShieldAlt className="feature-icon" />
          <div>
            <h4>Secure Shopping</h4>
            <p>100% Secure Payment</p>
          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}

export default Contact;