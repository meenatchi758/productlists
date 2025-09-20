import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} width="300" />
      <p>{product.description}</p>
      <h3>Price: ₹ {product.price}</h3>
      <Link to="/">⬅ Back to Products</Link>
    </div>
  );
};

export default ProductDetails;
