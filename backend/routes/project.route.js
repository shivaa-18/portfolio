import express from "express";
import {
  addProject,
  deleteProjectById,
  getProjects,
  toggleProjectVisibility,
  updateProjectById,
} from "../controllers/project.controller.js"; // Import the addProject controller
import getUploader from "../middleware/upload.js";

const router = express.Router();
const upload = getUploader("portfolio_projects");

router.post("/add", upload.single("projectImage"), addProject);
router.get("/", getProjects); // Get all projects
router.put("/update/:id", upload.single("projectImage"), updateProjectById); // Update project by ID
router.delete("/delete/:id", deleteProjectById); // Delete project by ID
router.patch("/:id/visibility", toggleProjectVisibility);

export default router;
