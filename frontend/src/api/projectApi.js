import axios from "axios";
import { API_URL } from "../utils/baseUrl";

// Add a new project
export const addProject = async (projectData, imageData) => {
  try {
    const formData = new FormData();

    // Append basic fields
    formData.append("projectName", projectData.projectName);
    formData.append("projectDescription", projectData.projectDescription);
    formData.append("projectLink", projectData.projectLink);
    formData.append("downloadLink", projectData.downloadLink);
    formData.append("startDate", projectData.startDate);
    formData.append("endDate", projectData.endDate);

    // ✅ Append tech array correctly
    projectData.tech.forEach((techItem) => {
      formData.append("tech[]", techItem); // using "tech[]" to signal it's an array
    });

    // Append image if available
    if (imageData) {
      formData.append("projectImage", imageData);
    }

    const response = await axios.post(`${API_URL}/project/add`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.error(
      "Error adding project:",
      error.response ? error.response.data : error.message
    );
    throw new Error("Error adding project. Please try again.");
  }
};

// Update a project by ID
export const updateProject = async (id, projectData, imageData) => {
  try {
    const formData = new FormData();
    // Append updated project data
    formData.append("projectName", projectData.projectName);
    formData.append("projectDescription", projectData.projectDescription);
    formData.append("projectLink", projectData.projectLink);
    formData.append("downloadLink", projectData.downloadLink);
    formData.append("tech", projectData.tech); // Pass as array if possible
    formData.append("startDate", projectData.startDate);
    formData.append("endDate", projectData.endDate);

    // Append new image if available
    if (imageData) {
      formData.append("projectImage", imageData);
    }

    const response = await axios.put(
      `${API_URL}/project/update/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data; // Return the updated project data
  } catch (error) {
    console.error(
      "Error updating project:",
      error.response ? error.response.data : error.message
    );
    throw new Error("Error updating project. Please try again.");
  }
};

// Get all projects
export const getProjects = async () => {
  try {
    const response = await axios.get(`${API_URL}/project/`);
    return response.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
};

// Delete a project by ID
export const deleteProject = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/project/delete/${id}`);
    return response.data; // Return the deletion confirmation
  } catch (error) {
    console.error("Error deleting project:", error);
    throw error;
  }
};

// Toggle visibility of a project
export const toggleProjectVisibility = async (id) => {
  const res = await axios.patch(`${API_URL}/project/${id}/visibility`);
  return res.data.project;
};
