import React from 'react'
import Nav from './Components/Nav'
import Home from './Components/Home'
import Product from './Components/Product'
import About from './Components/About'
import Contact from './Components/Contact'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
const App = () => {
  return (
    <>
    <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/Product" element={<Product/>}></Route>
        <Route path="/About" element={<About/>}></Route>
        <Route path="/Contact" element={<Contact/>}></Route>
      </Routes>

    </BrowserRouter>
   </>
  )
}

export default App;



