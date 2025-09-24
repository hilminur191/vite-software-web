import React from "react";
import "./Home.css"; // styling khusus untuk halaman ini

const Home: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Building Smarter Software, Faster.</h1>
        <p>
          We craft custom software solutions to help businesses grow and stay
          ahead in the digital era.
        </p>
        <div className="buttons">
          <button className="btn-primary">Get Started</button>
          <button className="btn-secondary">Contact Us</button>
        </div>
      </div>
    </section>
  );
};

export default Home;
