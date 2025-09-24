// src/Services.tsx
import React, { FC } from "react";
import "./Services.css";

const Services: FC = () => {
  return (
    <section id="services" className="services">
      <div className="services-content">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>Web Development</h3>
            <p>Modern, responsive, and scalable websites.</p>
          </div>
          <div className="service-card">
            <h3>Mobile App Development</h3>
            <p>iOS & Android apps tailored to your business.</p>
          </div>
          <div className="service-card">
            <h3>UI/UX Design</h3>
            <p>Intuitive, user-friendly, and elegant designs.</p>
          </div>
          <div className="service-card">
            <h3>Cloud Solutions</h3>
            <p>Secure and scalable cloud-based applications.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
