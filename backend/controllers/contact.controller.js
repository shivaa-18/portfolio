import Contact from "../models/contact.model.js";
import { sendMail } from "../utils/sendEmail.js";

export const submitContact = async (req, res) => {
  try {
    const { name, phone, email, message } = req.body;

    const newContact = new Contact({ name, phone, email, message });
    await newContact.save();

    // 📩 Send to admin (your email)
    await sendMail({
      to: process.env.ADMIN_EMAIL,
      subject: "New Contact Form Submission",
      text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nMessage: ${message}`,
    });

    // 📤 Send confirmation to user
    await sendMail({
      to: email,
      subject: "Thanks for contacting us!",
      text: `Hi ${name},\n\nThank you for reaching out. We have received your message and will get back to you soon.\n\nBest regards,\nAsif Abbasi`,
    });

    res.status(200).json({ message: "Message received and emails sent." });
  } catch (error) {
    console.error("Contact form error:", error.message);
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};

// Optional: Get all messages (e.g., for admin panel)
export const getAllContacts = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving messages", error: error.message });
  }
};

// delete by id
export const deleteContact = async (req, res) => {
  const { id } = req.params;
  try {
    const contact = await Contact.findByIdAndDelete(id);
    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({ message: "Contact deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
