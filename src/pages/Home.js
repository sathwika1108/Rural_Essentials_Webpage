import React, { useEffect, useState } from "react";
import axios from "axios";
import ServiceCard from "../components/ServiceCard";
import ProductCard from "../components/ProductCard";

function Home() {
  const [services, setServices] = useState([]);
  const [products, setProducts] = useState([]);
  const [news, setNews] = useState([]);

  useEffect(() => {
    axios.get("/api/services").then(res => setServices(res.data));
    axios.get("/api/products").then(res => setProducts(res.data));
    axios.get("/api/news").then(res => setNews(res.data));
  }, []);

  return (
    <div>
      {/* Services */}
      <section>
        <h2>Our Services</h2>
        <div style={{ display: "flex", gap: "14px" }}>
          {services.map(s => (
            <ServiceCard key={s._id} name={s.name} icon={s.icon} />
          ))}
        </div>
      </section>
      {/* Products */}
      <section>
        <h2>Available Products</h2>
        <div style={{ display: "flex", gap: "18px" }}>
          {products.slice(0, 6).map(p => (
            <ProductCard key={p._id} name={p.name} price={p.price} image={p.image} />
          ))}
        </div>
      </section>
      {/* News */}
      <section>
        <h2>News & Updates</h2>
        <ul>
          {news.map((n, i) => (
            <li key={i}>{n.headline}</li>
          ))}
        </ul>
      </section>
      {/* Contact */}
      <section>
        <h2>Contact Us</h2>
        <div>
          <p>Address: Maisammaguda.Hyderabad</p>
          <p>Helpline: +91-9032054000</p>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    axios.post("/api/contact", { name, message }).then(() => {
      alert("Message sent!");
      setName("");
      setMessage("");
    });
  }
  return (
    <form onSubmit={handleSubmit}>
      <input required placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} />
      <textarea required placeholder="Your Message" value={message} onChange={e => setMessage(e.target.value)} />
      <button type="submit">Send</button>
    </form>
  );
}

export default Home;
