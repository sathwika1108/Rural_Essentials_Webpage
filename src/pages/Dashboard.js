import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [user, setUser] = useState({ name: "", email: "", phone: "" });
  const [bookings, setBookings] = useState([]);
  const [edit, setEdit] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [displayPhone, setDisplayPhone] = useState("");

  useEffect(() => {
    // Use JWT to fetch user, here we decode locally for MVP, improve for prod!
    const token = localStorage.getItem("token");
    if (!token) return;
    const [, payload] = token.split(".");
    const decoded = JSON.parse(window.atob(payload));
    axios.get("/api/auth/user/" + decoded.id, {
      headers: { Authorization: "Bearer " + token }
    }).then(res => {
      setUser(res.data);
      setDisplayName(res.data.name);
      setDisplayPhone(res.data.phone);
    });
    axios.get("/api/bookings/me", {
      headers: { Authorization: "Bearer " + token }
    }).then(res => setBookings(res.data));
  }, []);

  function handleEdit(e) {
    e.preventDefault();
    const token = localStorage.getItem("token");
    axios.put("/api/auth/user/" + user._id, {
      name: displayName,
      phone: displayPhone
    }, {
      headers: { Authorization: "Bearer " + token }
    }).then(() => {
      alert("Profile updated");
      setEdit(false);
      setUser(u => ({ ...u, name: displayName, phone: displayPhone }));
    });
  }

  return (
    <div>
      <h2>Welcome !!</h2>
      <button onClick={() => setEdit(!edit)}>{edit ? "Cancel" : "Edit Profile"}</button>
      <br></br>
      {edit && (
        <form onSubmit={handleEdit}>
          <input value={displayName} onChange={e => setDisplayName(e.target.value)} />
          <input value={displayPhone} onChange={e => setDisplayPhone(e.target.value)} />
          <button>Save</button>
        </form>
      )}
      <br></br>
      <h3>Your Bookings:</h3>
      <ul>
        {bookings.map((b, i) =>
          <li key={i}>{b.products.map(p => p.name).join(", ")} (on {b.createdAt.slice(0,10)})</li>
        )}
      </ul>
    </div>
  );
}
export default Dashboard;
