import React from 'react'
import { FaTruck } from "react-icons/fa";
import './Nav.css'
import LOGO from '../assets/LOGO.png';
import { TiHeart } from "react-icons/ti";
import { IoBagCheckOutline } from "react-icons/io5";
import { MdOutlineAccountCircle } from "react-icons/md";
import { CiLogout } from "react-icons/ci";
import { IoIosLogIn } from "react-icons/io";
import { Link } from 'react-router-dom';

const Nav = () => {
    return (
        <>
        {/* <div className='sum'> */}
            <div className="Free">
                <div className="icon">
                    <FaTruck />
                </div>
                <p>FREE shippping when sales upto $1000</p>
            </div>
            <div className="main-container">
                <div className="container">
                    <div className="logo">
                        <img src={LOGO} alt="logo"></img>
                    </div>
                    <div className='search-box'>
                        <input type="text"  placeholder='Enter the product Name'></input>
                        <button>Search</button>
                    </div>
                    <div className='icon'>
                        <div className='account'>
                            <div className="user_icon">
                                <MdOutlineAccountCircle />
                            </div>
                            <p>Hello User!</p>
                        </div>
                        <div className='second-icon'>
                            <Link to="/" className='link'><TiHeart/></Link>
                            <Link to="/homee" className='link'><IoBagCheckOutline/></Link>   
                        </div>
                       
                    </div>
                </div>
            </div>
            <div className='header'>
                <div className='container'>
                    <div className='nav'>
                        <ul>
                        <li>
                            <Link to='/' className='link'>Home</Link>
                        </li>
                        <li>
                            <Link to='/Product' className='link'>Product</Link>
                        </li>
                        <li>
                            <Link to='/about' className='link'>About</Link>
                        </li>
                        <li>
                            <Link to='/contact' className='link'>Contact</Link>
                        </li>
                    </ul>
                    </div>
                    
                     <div className='auth'>
                       <button><IoIosLogIn /></button> 
                        <button><CiLogout /></button>


                     </div>
                </div>
            </div>
        {/* </div> */}
            
        </>
    )
}

export default Nav;
