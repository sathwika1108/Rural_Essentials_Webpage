import React from "react";
function ServiceCard({ name, icon }) {
  return (
    <div className="service-card">
      <img src={icon} alt={name} width={48} />
      <h4>{name}</h4>
      <section>
      <h2>Our Services</h2>
      <ul>
        <li>🧑‍⚕️Healthcare Assistance</li>
        <li>📚Education Support</li>
        <li>🧑‍🌾Agriculture Consultancy</li>
      </ul>
      </section>
    </div>
  );
}
export default ServiceCard;
