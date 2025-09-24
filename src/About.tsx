import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-content">
        <h2>About HNB Software Solutions</h2>
        <p>
          HNB Software Solutions is a technology company focused on delivering
          reliable and scalable digital products. We believe great software can
          transform businesses, and our mission is to provide innovative
          solutions that match every client’s needs.
        </p>

        <div className="vision-mission">
          <div className="vision">
            <h3>Our Vision</h3>
            <p>
              To be a trusted partner in digital transformation for businesses
              worldwide.
            </p>
          </div>
          <div className="mission">
            <h3>Our Mission</h3>
            <ul>
              <li>Deliver high-quality, scalable software.</li>
              <li>Provide excellent client support.</li>
              <li>Innovate continuously with the latest technologies.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
