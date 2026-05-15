import React from "react";
import "./About.css";
import profile from '../assets/profile.png'
import profile2 from '../assets/profile2.png'
import profile3 from '../assets/profile3.png'
import basket from '../assets/basket.png'
import { FaShoppingBag, FaTruck, FaShieldAlt } from "react-icons/fa";
import { MdOutlinePayments } from "react-icons/md";
import { RiRefund2Line } from "react-icons/ri";
import { FiUsers, FiPackage } from "react-icons/fi";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import Footer from './Footer'


const About = () => {
  return (
    <div className="aboutPage">
      <div className="aboutHero">
        <div className="aboutLeft">
          <p className="breadcrumb">Home | About Us</p>

          <h1>
            About <span>AP Merce</span>
          </h1>

          <p>
            AP Merce is your one-stop destination for quality products at the
            best prices. We are dedicated to providing an exceptional shopping
            experience with trust, convenience, and customer satisfaction.
          </p>
        </div>

        <div className="aboutRight">
            
          <img src={basket} alt="" />
        </div>
      </div>

      <div className="statsSection">
        <div className="statCard">
          <FiUsers className="statIcon" />
          <h2>50K+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="statCard">
          <FiPackage className="statIcon" />
          <h2>10K+</h2>
          <p>Products Available</p>
        </div>

        <div className="statCard">
          <FaTruck className="statIcon" />
          <h2>100+</h2>
          <p>Cities We Deliver</p>
        </div>

        <div className="statCard">
          <HiOutlineBadgeCheck className="statIcon" />
          <h2>99%</h2>
          <p>Customer Satisfaction</p>
        </div>
      </div>

      <div className="middleSection">
        <div className="storyBox">
          <h2>Our Story</h2>
          <p>
            AP Merce was founded with a simple mission — to make online shopping
            easy, affordable, and reliable for everyone.
          </p>

          <p>
            From the latest trends to everyday essentials, we bring quality and
            value right to your doorstep.
          </p>

          <button>Shop Now</button>
        </div>

        <div className="chooseBox">
          <h2>Why Choose Us?</h2>

          <div className="chooseItem">
            <FaShoppingBag className="chooseIcon" />
            <div>
              <h4>Quality You Can Trust</h4>
              <p>We carefully select products for the best quality.</p>
            </div>
          </div>

          <div className="chooseItem">
            <FaTruck className="chooseIcon" />
            <div>
              <h4>Fast Delivery</h4>
              <p>Quick and secure delivery across India.</p>
            </div>
          </div>

          <div className="chooseItem">
            <MdOutlinePayments className="chooseIcon" />
            <div>
              <h4>Easy Payments</h4>
              <p>Safe and secure payment methods.</p>
            </div>
          </div>

          <div className="chooseItem">
            <FaShieldAlt className="chooseIcon" />
            <div>
              <h4>Secure Shopping</h4>
              <p>Your data and payments are 100% protected.</p>
            </div>
          </div>
        </div>

        <div className="teamBox">
          <h2>Meet Our Team</h2>

          <div className="teamCards">
            <div className="teamCard">
              <img src={profile} alt="" />
              <h4>Anisha Parmar</h4>
              <p>Founder & CEO</p>
            </div>

            <div className="teamCard">
              <img src={profile2} alt="" />
              <h4>Parmeet Kaur</h4>
              <p>Head of Operations</p>
            </div>

            <div className="teamCard">
              <img src={profile3} alt="" />
              <h4>Himanshi Bisht</h4>
              <p>Marketing Head</p>
            </div>
          </div>
        </div>
      </div>

  <div className="bottomFeatures">
        <div className="feature">
          <FaTruck className="featureIcon" />
          <div>
            <h4>Free Shipping</h4>
            <p>On Orders Above $100</p>
          </div>
        </div>

        <div className="feature">
          <MdOutlinePayments className="featureIcon" />
          <div>
            <h4>Cash On Delivery</h4>
            <p>Safe & Secure Payment</p>
          </div>
        </div>

        <div className="feature">
          <RiRefund2Line className="featureIcon" />
          <div>
            <h4>7 Days Return</h4>
            <p>Easy Product Return Policy</p>
          </div>
        </div>

        <div className="feature">
          <FaShieldAlt className="featureIcon" />
          <div>
            <h4>Secure Shopping</h4>
            <p>100% Secure Payment</p>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default About;





