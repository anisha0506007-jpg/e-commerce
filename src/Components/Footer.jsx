import React from "react";
import "./Footer.css";
import Visa from '../assets/Visa.png'
import s from '../assets/s.svg'
import amex from '../assets/amex.png'
import upi from '../assets/upi.webp'
import paypal from '../assets/paypal.png'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";




const Footer = () => {
  return (
    <footer className="footer">

    
      <div className="footer-main">

        <div className="footer-col brand">
          <h2>AP MERCE</h2>
          <p>
            Smart shopping trusted by millions. Quality products, best prices
            and a better shopping experience.
          </p>

          <div className="socials">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaYoutube />
          </div>
        </div>

        <div className="footer-col">
          <h3>Shop</h3>
          <ul>
            <li>All Products</li>
            <li>Menwear</li>
            <li>Womenwear</li>
            <li>Sarees</li>
            <li>Jewellery</li>
            <li>Electronics</li>
            <li>Home & Kitchen</li>
            <li>Kids & Toys</li>
            <li>Bags & Footwear</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Careers</li>
            <li>Our Blog</li>
            <li>Press & Media</li>
            <li>Become a Seller</li>
            <li>Investor Relations</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Customer Service</h3>
          <ul>
            <li>Help Center</li>
            <li>Track Your Order</li>
            <li>Shipping & Delivery</li>
            <li>Returns & Refunds</li>
            <li>Cancellation Policy</li>
            <li>Privacy Policy</li>
            <li>FAQ</li>
          </ul>

          <div className="newsletter">
            <h3>Newsletter</h3>
            <p>Get updates on offers & new arrivals</p>

            <div className="newsletter-box">
              <input type="email" placeholder="Enter your email" />
              <button>➜</button>
            </div>

            <label>
              <input type="checkbox" /> I agree to receive emails
            </label>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 AP Merce. All rights reserved.</p>

        <div className="payments">
          <img src={Visa} alt="Visa" />
          <img src={s} alt="mastercard" />     
          <img src={amex} alt="Amex" />
          <img src={paypal} alt="Paypal" />
          <img src={upi} alt="UPI" />
          
        </div>

        <select>
          <option>English (US)</option>
        </select>
      </div>
    </footer>
  );
};

export default Footer;