import React from "react";
import { Link } from "react-router-dom";
import products from "../data";

const ProductList = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Product List</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {products.map(product => (
          <div key={product.id} style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
            <img src={product.image} alt={product.name} width="150" />
            <h3>{product.name}</h3>
            <p>₹ {product.price}</p>
            {/* Link to details page */}
            <Link to={`/product/${product.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
