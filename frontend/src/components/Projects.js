import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { getProjects } from "../api/projectApi.js"; // Import the getProjects API
import "../assets/css/Projects.css";
import { formatDate } from "../utils/formatDate.js";
import { truncateText } from "../utils/truncateText.js";
import "../assets/css/Loader.css";

const Projects = () => {
  const [projects, setProjects] = useState([]); // Store fetched projects
  const [loading, setLoading] = useState(true); // Loading state

  // Fetch projects when the component mounts
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const fetchedProjects = await getProjects();
        const visibleProjects = fetchedProjects.filter(
          (project) => project.isVisible
        ); // ✅ Filter here
        setProjects(visibleProjects);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching projects:", error);
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Show animated futuristic loader while data is being fetched
  if (loading) {
    return (
      <div className="loader-container">
        <motion.h1
          className="loader-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Loading Projects...
        </motion.h1>

        <motion.div
          className="glow-line"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
        />

        <motion.p
          className="loader-subtext"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          Assembling the future...
        </motion.p>
      </div>
    );
  }

  return (
    <div className="projects-container">
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-projects"
      >
        PROJECTS
      </motion.h3>

      <div className="projects-grid">
        {/* Dynamically render projects */}
        {projects.map((project) => (
          <motion.div
            key={project._id}
            className="box"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="projects">
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
              >
                {project.projectName} ({formatDate(project.startDate)} -{" "}
                {project.endDate ? formatDate(project.endDate) : "Present"})
              </motion.h3>

              <div className="projects-text">
                <div className="image">
                  {/* Use the formatImageUrl function to handle the image URL */}
                  <motion.img
                    src={project.projectImage}
                    alt={project.projectName}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <div className="projects-description">
                  <p>{truncateText(project.projectDescription)}</p>
                  <div className="stack">
                    {/* Render the tech stack dynamically */}
                    {project.tech.map((tech, index) => (
                      <motion.p
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1.5 }}
                      >
                        {tech}
                      </motion.p>
                    ))}
                  </div>

                  {project.projectLink && (
                    <div className="link">
                      <NavLink to={project.projectLink} target="_blank">
                        Live Demo{" "}
                        <i className="fa-solid fa-up-right-from-square"></i>
                      </NavLink>
                    </div>
                  )}
                  {project.downloadLink && (
                    <div className="link">
                      <NavLink to={project.downloadLink} target="_blank">
                        Click here to download the app{" "}
                        <i className="fa-solid fa-download"></i>
                      </NavLink>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
