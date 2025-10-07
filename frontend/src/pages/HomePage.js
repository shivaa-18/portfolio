import { useEffect, useState } from "react";
import Home from "../components/Home";
import About from "../components/About";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import "../assets/css/HomePage.css";
import { FaChevronUp } from "react-icons/fa";

const HomePage = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (scrollTop / docHeight) * 100;

      setShowScrollTop(scrollTop > 200);
      setScrollProgress(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <section id="home" className="mb">
        <Home />
        <hr className="futuristic-hr" />
      </section>
      <section id="about" className="mb">
        <About />
        <hr className="futuristic-hr" />
      </section>
      <section id="projects" className="mb">
        <Projects />
        <hr className="futuristic-hr" />
      </section>
      <section id="contact">
        <Contact />
        <hr className="futuristic-hr" />
      </section>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`scroll-to-top-button ${
          showScrollTop ? "visible" : "hidden"
        }`}
        style={{ "--scroll-progress": `${scrollProgress}%` }}
        aria-label="Scroll to top"
      >
        <div className="inner-circle">
          <FaChevronUp size={24} />
        </div>
      </button>
    </div>
  );
};

export default HomePage;
