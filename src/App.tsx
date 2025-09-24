import "./App.css";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Portfolio from "./Portfolio";
import Testimonials from "./Testimonials";
import Contact from "./Contact";

const App: React.FC = () => {
  return (
    <div>
      <Navbar />
      <main style={{ paddingTop: "64px" }}>
        <Home />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
    </div>
  );
};

export default App;
