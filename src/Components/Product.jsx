import React from "react";
import "./Product.css";
import basket from'../assets/basket.png'
import { FaStar, FaHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { HiAdjustmentsHorizontal } from "react-icons/hi2";
import Footer from './Footer'

const products = [
  {
    id: 1,
    category: "Lehengas",
    title: "Embroidered Bridal Lehenga",
    price: "$299.99",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    category: "Menwear",
    title: "Royal Silk Sherwani",
    price: "$199.99",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    category: "Sarees",
    title: "Kanjeevaram Silk Saree",
    price: "$159.99",
    rating: "4.7",
    image:"https://rushini.in/cdn/shop/files/1_8bc903cf-eadf-4926-b9ab-6f55fcd99329.jpg?v=1690039502"
  },
  {
    id: 4,
    category: "Jewellery",
    title: "Traditional Gold Jhumka",
    price: "$89.99",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    category: "Womenwear",
    title: "Floral Printed Kurti",
    price: "$29.99",
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    category: "Electronics",
    title: "Wireless Bluetooth Headphones",
    price: "$49.99",
    rating: "4.4",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
  },
  {
  id: 7,
  category: "Fashion",
  title: "Stylish Casual Sneakers",
  price: "$59.99",
  rating: "4.6",
  image:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop",
},

{
  id: 8,
  category: "Home Decor",
  title: "Modern Table Lamp",
  price: "$34.99",
  rating: "4.3",
  image:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop",
},

{
  id: 9,
  category: "Accessories",
  title: "Luxury Smart Watch",
  price: "$89.99",
  rating: "4.7",
  image:
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
},
{
  id: 10,
  category: "Gaming",
  title: "RGB Gaming Keyboard",
  price: "$69.99",
  rating: "4.5",
  image:
    "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=800&auto=format&fit=crop",
},

{
  id: 11,
  category: "Fitness",
  title: "Adjustable Dumbbell Set",
  price: "$99.99",
  rating: "4.8",
  image:
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
},

{
  id: 12,
  category: "Photography",
  title: "Professional DSLR Camera",
  price: "$499.99",
  rating: "4.9",
  image:
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop",
}
];

const Product = () => {
  return (
    <div className="productPage">

      <div className="productHero">
        <div className="heroLeft">
          <p className="breadCrumb">Home / Product</p>

          <h1>All Products</h1>

          <p>
            Discover our wide range of products
            <br />
            carefully selected for you.
          </p>
        </div>

        <div className="heroRight">
          <img
          src={basket}
          />
        </div>
      </div>


      <div className="productContainer">

        <div className="sidebar">
          <div className="filterTop">
            <h3>Filters</h3>
            <HiAdjustmentsHorizontal />
          </div>

          <div className="filterBox">
            <h4>Categories</h4>

            <label>
              <input type="radio" name="cat" /> All Categories
            </label>

            <label>
              <input type="radio" name="cat" /> Menwear
            </label>

            <label>
              <input type="radio" name="cat" /> Womenwear
            </label>

            <label>
              <input type="radio" name="cat" /> Lehengas
            </label>

            <label>
              <input type="radio" name="cat" /> Sarees
            </label>

            <label>
              <input type="radio" name="cat" /> Jewellery
            </label>
          </div>

          <div className="filterBox">
            <h4>Price Range</h4>

            <input type="range" />
          </div>

          <div className="filterBox">
            <h4>Ratings</h4>

            <label>
              <input type="checkbox" /> ⭐⭐⭐⭐⭐
            </label>

            <label>
              <input type="checkbox" /> ⭐⭐⭐⭐
            </label>

            <label>
              <input type="checkbox" /> ⭐⭐⭐
            </label>
          </div>
        </div>


        <div className="productsArea">
          <div className="topBar">
            <p>Showing 1-12 of 120 products</p>

            <select>
              <option>Popular</option>
              <option>Latest</option>
              <option>Price Low</option>
              <option>Price High</option>
            </select>
          </div>

          <div className="productGrid">
            {products.map((item) => (
              <div className="card" key={item.id}>
                <img src={item.image} alt="" />

                <span className="category">{item.category}</span>

                <h3>{item.title}</h3>

                <div className="rating">
                  <FaStar />
                  <span>{item.rating}</span>
                </div>

                <div className="bottomCard">
                  <h2>{item.price}</h2>

                  <div className="cardIcons">
                    <FaHeart />
                    <FiShoppingCart />
                  </div>
                </div>
              </div>
            ))}
          </div>


          <div className="pagination">
            <button>{"<"}</button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button>{">"}</button>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Product;