import React, { useState } from "react";

function Products() {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Smartphone",
      price: "₹20,000",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    },
    {
      id: 2,
      name: "Laptop",
      price: "₹55,000",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
    },
    {
      id: 3,
      name: "Smart Watch",
      price: "₹5,000",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400",
    },
    {
      id: 4,
      name: "Headphones",
      price: "₹2,500",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    },
    {
      id: 5,
      name: "Camera",
      price: "₹30,000",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
    },
    {
      id: 6,
      name: "Tablet",
      price: "₹15,000",
      image:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
    },
    {
      id: 7,
      name: "Gaming Mouse",
      price: "₹1,500",
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
    },
    {
      id: 8,
      name: "Bluetooth Speaker",
      price: "₹3,500",
      image:
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400",
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div style={{ padding: "50px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >
        <h1>Our Products</h1>

        {/* Cart Icon */}
        <div
          style={{
            fontSize: "28px",
            position: "relative",
            cursor: "pointer",
          }}
        >
          🛒

          <span
            style={{
              position: "absolute",
              top: "-10px",
              right: "-15px",
              background: "red",
              color: "white",
              borderRadius: "50%",
              width: "22px",
              height: "22px",
              fontSize: "14px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {cart.length}
          </span>
        </div>
      </div>

      {/* Products */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              width: "220px",
              borderRadius: "10px",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />

            <h3>{product.name}</h3>
            <p>{product.price}</p>

            <button
              onClick={() => addToCart(product)}
              style={{
                padding: "10px",
                border: "none",
                background: "#007bff",
                color: "white",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;