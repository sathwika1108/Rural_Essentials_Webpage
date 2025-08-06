import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("/api/products?search=" + search).then(res => setProducts(res.data));
  }, [search]);

  function addToCart(productId) {
    setCart(c => [...c, productId]);
  }
  function handleBooking() {
    const token = localStorage.getItem("token");
    axios.post("/api/bookings", { products: cart }, {
      headers: { Authorization: "Bearer " + token }
    }).then(() => {
      alert("Booking made!");
      setCart([]);
    }).catch(() => alert("Please login to book."));
  }

  return (
    <div>
      <h2>All Products</h2>
      <input
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        {products.map(p =>
          <ProductCard
            key={p._id}
            name={p.name}
            price={p.price}
            image={p.image}
            onAddToCart={() => addToCart(p._id)}
          />
        )}
      </div>
      {cart.length > 0 && (
        <div>
          <h3>Cart:</h3>
          <ul>
            {cart.map(cid => {
              const prod = products.find(p => p._id === cid);
              return prod ? <li key={cid}>{prod.name}</li> : null;
            })}
          </ul>
          <button onClick={handleBooking}>Book Selected Products</button>
        </div>
      )}
    </div>
  );
}

export default ProductsPage;
