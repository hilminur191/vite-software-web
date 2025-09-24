import React, { FC } from "react";
import "./Portfolio.css";

const Portfolio: FC = () => {
  return (
    <section id="portfolio" className="portfolio">
      <div className="portfolio-content">
        <h2>Our Projects</h2>
        <div className="portfolio-grid">
          <div className="portfolio-card">
            <h3>SmartAccount App</h3>
            <p>A finance management platform with AI insights.</p>
          </div>
          <div className="portfolio-card">
            <h3>EduLearn</h3>
            <p>Online learning system for schools & universities.</p>
          </div>
          <div className="portfolio-card">
            <h3>RetailX</h3>
            <p>Custom e-commerce solution for SMEs.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
