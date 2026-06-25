import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  return (
    <div className="home">

      <section className="hero">
        <h1>ShopEase</h1>
        <p>Your One-Stop Online Shopping Destination</p>
        <button onClick={() => navigate("/products")}>
          Shop Now
        </button>
      </section>

      <section className="categories">
        <h2>Categories</h2>

        <div className="category-container">
          <div className="card">
            <h3>Electronics</h3>
            <p>Mobiles, Laptops & Accessories</p>
          </div>

          <div className="card">
            <h3> Fashion</h3>
            <p>Trending Clothes & Footwear</p>
          </div>

          <div className="card">
            <h3>Home Essentials</h3>
            <p>Furniture & Daily Needs</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;