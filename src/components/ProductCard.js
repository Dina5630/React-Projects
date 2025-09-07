
import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h4>{product.name}</h4>
      <p className="category">{product.category}</p>
      <p className="price">₹ {product.price}</p>
      <button>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
