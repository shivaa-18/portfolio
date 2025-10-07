import express from "express";
import {
  submitContact,
  getAllContacts,
  deleteContact,
} from "../controllers/contact.controller.js";

const router = express.Router();

router.post("/", submitContact);
router.get("/", getAllContacts);
router.delete("/del/:id", deleteContact);

export default router;
