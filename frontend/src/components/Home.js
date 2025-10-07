import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Typed from "typed.js";
import { motion } from "framer-motion"; // For smooth animations
import "../assets/css/Home.css";
import hii from "../assets/images/hii.png";
import nextjs from "../assets/images/nextjs-logo.webp";
import typescript from "../assets/images/typescript.webp";
import javascript from "../assets/images/js.png";
import react from "../assets/images/react.png";
import node from "../assets/images/nodejs.png";
import mongodb from "../assets/images/mongodb.png";
import tailwindcss from "../assets/images/tailwindcss.png";
import aws from "../assets/images/aws.png";
import azure from "../assets/images/azure.png";
// import FloatingOrbs from "./FloatingOrbs";
import { FaDownload } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const Home = () => {
  const [showIcon, setShowIcon] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 720);

  const toggleShow = () => {
    setShowIcon(!showIcon);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 720);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const typed = new Typed("#element", {
      strings: ["Web Developer,", "App Developer,", "Full Stack Developer."],
      typeSpeed: 60,
      backSpeed: 40,
      loop: true,
      showCursor: false, // Hide cursor for a cleaner look
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <>
      <div className="home-container">
        {/* <FloatingOrbs /> */}

        <div className="hero-main">
          <div className="hero-text">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Hi, I'm <span className="purple">Asif Abbasi</span>{" "}
              <img className="hii" src={hii} alt="" />
              <br /> and I am a passionate <br />
            </motion.h1>

            <div>
              <h1 className="typed">
                in
                <motion.span
                  id="element"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 2 }}
                ></motion.span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
            >
              I'm a passionate Full-Stack Developer with hands-on experience in
              the MERN stack. <br /> I love building clean, responsive, and
              scalable web apps, working with APIs, and collaborating with
              teams. Always eager to learn and grow, I aim to create meaningful
              digital experiences that make an impact.
            </motion.p>
          </div>

          <button onClick={toggleShow} className="show_icon_button">
            {showIcon ? (
              <IoIosArrowForward size={20} />
            ) : (
              <IoIosArrowBack size={20} />
            )}
          </button>

          <motion.div
            className="hero-pic"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            {/* You can add an image or animation here */}
          </motion.div>
        </div>

        <div className="button-tech">
          <div className="buttons">
            <NavLink
              to="https://drive.google.com/file/d/14KJKjpOvz-RMYLnbh7NuQol7vn67mX4F/view?usp=sharing"
              target="_blank"
            >
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0 0 15px #0fffc1, 0 0 40px #00f0ff",
                }}
                transition={{ duration: 0.3 }}
              >
                <FaDownload className="btn-icon" />
                Download Resume
              </motion.button>
            </NavLink>
          </div>

          <div className="tech">
            <motion.h4
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Tech Stack
            </motion.h4>
            <div className="lang">
              <motion.div className="center">
                <motion.img
                  className="nextjs"
                  src={nextjs}
                  alt=""
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.img
                  className="typescript"
                  src={typescript}
                  alt=""
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.img
                  src={javascript}
                  alt=""
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.img
                  src={react}
                  alt=""
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.img
                  src={node}
                  alt=""
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.img
                  className="mongodb"
                  src={mongodb}
                  alt=""
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.img
                  className="tailwind"
                  src={tailwindcss}
                  alt=""
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.img
                  className="aws"
                  src={aws}
                  alt=""
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.img
                  className="azure"
                  src={azure}
                  alt=""
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.i
                  className="fa-brands fa-html5"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                ></motion.i>
                <motion.i
                  className="fa-brands fa-css3-alt"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                ></motion.i>
              </motion.div>
            </div>
          </div>
        </div>

        <div
          className={`social_icons ${
            isMobile && !showIcon ? "hidden-mobile" : ""
          }`}
        >
          <div className="icon li">
            <NavLink
              to="https://www.linkedin.com/in/asif-abbasi-42962a245"
              target="_blank"
            >
              <motion.i
                className="fa-brands fa-linkedin"
                whileHover={{ scale: 1.2, color: "#0A66C2" }}
                transition={{ duration: 0.3 }}
              ></motion.i>
            </NavLink>
          </div>
          <div className="icon wp">
            <NavLink to="https://wa.me/918788238470" target="_blank">
              <motion.i
                className="fa-brands fa-whatsapp"
                whileHover={{ scale: 1.2, color: "#25D366" }}
                transition={{ duration: 0.3 }}
              ></motion.i>
            </NavLink>
          </div>
          <div className="icon git">
            <NavLink to="https://github.com/AsifAbbasi11996/" target="_blank">
              <motion.i
                className="fa-brands fa-github"
                whileHover={{ scale: 1.2, color: "#fff" }}
                transition={{ duration: 0.3 }}
              ></motion.i>
            </NavLink>
          </div>
          <div className="icon mail">
            <NavLink to="mailto:asifabbasi7666@gmail.com" target="_blank">
              <motion.i
                className="fa-solid fa-square-envelope"
                whileHover={{ scale: 1.2, color: "#4285f4" }}
                transition={{ duration: 0.3 }}
              ></motion.i>
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
