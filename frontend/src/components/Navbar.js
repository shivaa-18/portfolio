import { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import "../assets/css/Navbar.css";
import { TbMenu3 } from "react-icons/tb";
import { VscClose } from "react-icons/vsc";

const Navbar = () => {
  const [click, setClick] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleClick = () => setClick(!click);
  const closeMenu = () => setClick(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`navbar ${click ? "navbar-active" : ""} ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <div className="nav">
        <div className="left">
          <ScrollLink
            to="home"
            smooth={true}
            duration={500}
            offset={-70}
            onClick={closeMenu}
            className="brand-link"
          >
            <h3 className="brand-name">Asif.dev</h3>
          </ScrollLink>
        </div>
      </div>

      <div className="hamburger" onClick={handleClick}>
        {click ? <VscClose size={35} /> : <TbMenu3 size={35} />}
      </div>

      <div className={click ? "right active" : "right"}>
        <ul>
          <li>
            <ScrollLink
              to="home"
              smooth={true}
              duration={500}
              offset={-70}
              spy={true}
              activeClass="active-link"
              onClick={closeMenu}
            >
              Home
            </ScrollLink>
          </li>
          <li>
            <ScrollLink
              to="about"
              smooth={true}
              duration={500}
              offset={-70}
              spy={true}
              activeClass="active-link"
              onClick={closeMenu}
            >
              About
            </ScrollLink>
          </li>
          <li>
            <ScrollLink
              to="projects"
              smooth={true}
              duration={500}
              offset={-70}
              spy={true}
              activeClass="active-link"
              onClick={closeMenu}
            >
              Projects
            </ScrollLink>
          </li>
          <li>
            <ScrollLink
              to="contact"
              smooth={true}
              duration={500}
              offset={-70}
              spy={true}
              activeClass="active-link"
              onClick={closeMenu}
            >
              Contact
            </ScrollLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
