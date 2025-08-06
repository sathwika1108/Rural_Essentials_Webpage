import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    axios
      .post("/api/auth/register", { name, email, password, phone })
      .then(() => {
        alert("Signup successful");
        navigate("/login");
      })
      .catch(() => alert("Signup failed"));
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>
      <input required placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input required placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
      <input required type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button>Register</button>
    </form>
  );
}
export default Signup;
