import { motion } from "framer-motion";
import "../assets/css/About.css";

const About = () => {
  return (
    <div className="about-container">
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-about"
      >
        ABOUT ME
      </motion.h3>
      <div className="about-wrapper">
        {/* LEFT SIDE */}
        <div className="about-left">
          <motion.h3
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Motivated MERN Stack Developer
          </motion.h3>

          <p>
            I'm a Full-Stack Developer with hands-on experience in the MERN
            stack (MongoDB, Express.js, React.js, Node.js). I enjoy building
            responsive, scalable web apps and working with RESTful APIs. I'm
            passionate about clean code, performance optimization, and building
            user-friendly experiences.
          </p>

          <motion.h3
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Technical Skills
          </motion.h3>
          <ul>
            <li>
              <strong>Frontend:</strong> Next.js, TypeScript, React.js,
              JavaScript, HTML5, CSS3, Tailwind CSS, Vite.js
            </li>
            <li>
              <strong>Backend:</strong> Node.js, Express.js
            </li>
            <li>
              <strong>Database:</strong> MongoDB
            </li>
            <li>
              <strong>Tools:</strong> Git, GitHub, VS Code, Postman
            </li>
            <li>
              <strong>Soft Skills:</strong> Teamwork, Communication, Problem
              Solving
            </li>
          </ul>

          <motion.h3
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            Education
          </motion.h3>
          <p>
            <strong>BSc in Computer Science</strong> <br />
            Thakur Ramnarayan College of Arts and Commerce, India <br />
            Aug 2020 - May 2023
          </p>
        </div>

        {/* GLOWING DIVIDER */}
        <div className="divider"></div>

        {/* RIGHT SIDE */}
        <div className="about-right">
          <motion.h3
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            Experience
          </motion.h3>

          <div className="about-job">
            <p>
              <strong>Mern Stack Developer Intern</strong> | Site Galleria Pvt
              Ltd
            </p>
            <p>June 2025 - Present | Bangalore, Karnataka</p>
            <ul>
              <li>
                Currently working on advanced full-stack applications using
                Next.js and TypeScript.
              </li>
              <li>
                Implementing Neo4j as a graph database to model complex
                relationships efficiently.
              </li>
              <li>
                Building responsive user interfaces and optimizing performance
                for scalable applications.
              </li>
              <li>
                Collaborating with senior developers to follow best practices
                and deliver robust features.
              </li>
            </ul>

            <p>
              <strong>Web Developer</strong> | RDIGI WORKS
            </p>
            <p>June 2024 - Nov 2024 | Bhayandar, Maharashtra</p>
            <ul>
              <li>
                Developed full-stack apps using Node.js and MongoDB to improve
                backend functionality.
              </li>
              <li>
                Collaborated with frontend developers to integrate RESTful APIs.
              </li>
              <li>
                Conducted testing and debugging to ensure smooth user
                experience.
              </li>
            </ul>

            <p>
              <strong>Frontend Developer Intern</strong> | Codify Institute
            </p>
            <p>Mar 2024 - May 2024 | Virar, Maharashtra</p>
            <ul>
              <li>
                Built responsive UI components with React.js and Tailwind CSS.
              </li>
              <li>Integrated frontend with backend APIs.</li>
              <li>Gained real-world experience in modern web development.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
