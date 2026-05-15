import React from 'react'
import { Link } from 'react-router-dom';
import { FaLongArrowAltRight } from "react-icons/fa";
import girl from '../assets/girl.png';
import './Home.css';
import Product from './ProductBox'
import gold from '../assets/gold.webp'
import { BsShieldCheck } from "react-icons/bs";
import Footer from './Footer'
const Home = () => {
    return (
        <>
            <div className="top-banner">
                <div className='container'>
                    <div className='detail'>
                        <h2>
                            Smart Shopping <br />
                            Trusted by <br />
                            millions, 2026<br/>
                          

                        </h2>
                        <Link to='/Product' className='link'>Shop Now <FaLongArrowAltRight /></Link>
                    </div>
                    <div className='image-box'>
                        <img src={girl} alt="Pic"></img>
                    </div>
                </div>
            </div>


            <div className='service-container'>

                <div className='service-box'>
                    <div className='service-icon'>🚚</div>
                    <div className='service-detail'>
                        <h4>Free Shipping</h4>
                        <p>On Orders Above $100</p>
                    </div>
                </div>

                <div className='service-box'>
                    <div className='service-icon'>💵</div>
                    <div className='service-detail'>
                        <h4>Cash On Delivery</h4>
                        <p>Safe & Secure Payment</p>
                    </div>
                </div>

                <div className='service-box'>
                    <div className='service-icon'>🔄</div>
                    <div className='service-detail'>
                        <h4>7 Days Return</h4>
                        <p>Easy Product Return Policy</p>
                    </div>
                </div>
                <div className='service-box'>
                    <div className='service-icon'><BsShieldCheck /></div>
                    <div className='service-detail'>
                        <h4>Secure Shopping</h4>
                        <p>100% secure Payment</p>
                    </div>
                </div>

            </div>
            <h1 class="product-title">Top Products-</h1>
            <Product />
            <Footer/>
        </>
    )
}

export default Home;
