import Project from "../models/projects.model.js";

// Add project
export const addProject = async (req, res) => {
  try {
    const {
      projectName,
      projectDescription,
      projectLink,
      downloadLink,
      tech,
      startDate,
      endDate,
    } = req.body;

    // ✅ Cloudinary URL from multer-storage-cloudinary
    let projectImage = "";
    if (req.file && req.file.path) {
      projectImage = req.file.path;
    }

    const newProject = new Project({
      projectName,
      projectDescription,
      projectLink,
      downloadLink,
      tech,
      startDate,
      endDate,
      projectImage,
    });

    await newProject.save();

    res.status(201).json({
      message: "Project added successfully",
      project: newProject,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update project by ID
export const updateProjectById = async (req, res) => {
  const { id } = req.params;

  try {
    // Find the existing project
    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const {
      projectName,
      projectDescription,
      projectLink,
      downloadLink,
      tech,
      startDate,
      endDate,
    } = req.body;

    // If a new image was uploaded via Cloudinary
    let projectImage = project.projectImage;
    if (req.file && req.file.path) {
      projectImage = req.file.path;
    }

    // Update fields
    project.projectName = projectName || project.projectName;
    project.projectDescription =  projectDescription || project.projectDescription;
    project.projectLink = projectLink || project.projectLink;
    project.downloadLink = downloadLink || project.downloadLink;
    project.tech = tech || project.tech;
    project.startDate = startDate || project.startDate;
    project.endDate = endDate || project.endDate;
    project.projectImage = projectImage;

    // Save the updated project
    await project.save();

    res.status(200).json({ message: "Project updated successfully", project });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// get all projects
export const getProjects = async (req, res) => {
  try {
    const project = await Project.find().sort({ createdAt: -1 });
    res.status(200).json(project);
  } catch (error) {
    console.error("Error fetching project", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Delete project by ID
export const deleteProjectById = async (req, res) => {
  const { id } = req.params; // Get the project ID from the URL params
  try {
    // Find and delete the project by ID
    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Toggle visibility of a project
export const toggleProjectVisibility = async (req, res) => {
  const { id } = req.params;

  try {
    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Flip the visibility
    project.isVisible = !project.isVisible;

    await project.save();

    res.status(200).json({
      message: `Project visibility set to ${project.isVisible}`,
      project,
    });
  } catch (error) {
    console.error("Error toggling visibility:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
