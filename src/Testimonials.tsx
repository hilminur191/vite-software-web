import "./Testimonials.css";

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials-content">
        <h2>What Our Clients Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p>
              "HNB Software helped us launch our platform 2x faster. Amazing
              team!"
            </p>
            <h4>– John, Startup Founder</h4>
          </div>
          <div className="testimonial-card">
            <p>
              "The app design exceeded our expectations. Our users love it!"
            </p>
            <h4>– Sarah, Product Manager</h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
