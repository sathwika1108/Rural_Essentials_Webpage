import React from "react";
function ProductCard({ name, price, image, onAddToCart }) {
  return (
  <div className="product-card">
    
      <h4>{name}</h4>
      <p>₹{price}</p>
      {onAddToCart && <button onClick={onAddToCart}>Add to cart</button>}
    
   
  </div>
  );
}
export default ProductCard;
    

