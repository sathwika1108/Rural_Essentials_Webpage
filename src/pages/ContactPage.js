import React, { useState } from "react";
import axios from "axios";
export default function ContactPage() {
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
    <div>
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input required placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} />
        <textarea required placeholder="Your Message" value={message} onChange={e => setMessage(e.target.value)} />
        <button type="submit">Send</button>
      </form>
      <p>Address: Maisammaguda,Hyderabad</p>
      <p>Helpline: +91-9032054000</p>
    </div>
  );
}
