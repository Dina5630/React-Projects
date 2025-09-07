import React from "react";
import "./Products.css";

const Products = ({ products }) => {
  return (
    <div className="products-container">
      {products.map((item) => (
        <div key={item.id} className="product-card">
          <img
            src={item.image}
            alt={item.name}
            className="product-image"
          />
          <h3>{item.name}</h3>
          <p>Category: {item.category}</p>
          <p>Price: ₹{item.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Products;
