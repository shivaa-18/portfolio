import { useState, useRef } from "react";
import { motion } from "framer-motion";
import "../assets/css/Contact.css";
import { IoIosSend } from "react-icons/io";
import { submitContact } from "../api/contactApi";

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Replace this function inside Contact component
  const sendEmail = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");

    try {
      await submitContact(formData); // 🔄 Send data to backend

      setStatusMessage(
        "✅ Thank you for reaching out! We will get back to you soon."
      );
      setTimeout(() => setStatusMessage(""), 2000);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      setStatusMessage("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-container">
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-contact"
      >
        CONTACT
      </motion.h3>
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        Don't be shy! Hit me up! 👇
      </motion.h3>

      {/* Contact Form Section */}
      <motion.div
        className="contact-form"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <form ref={form} onSubmit={sendEmail}>
          {/* Name Input */}
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
            />
          </div>

          <div className="two">
            {/* Phone input  */}
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your Phone"
                required
              />
            </div>
            {/* Email Input */}
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
              />
            </div>
          </div>

          {/* Message Textarea */}
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
            />
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <IoIosSend /> {isSubmitting ? "Sending..." : "Send Message"}
          </motion.button>
        </form>

        {/* Status Message */}
        {statusMessage && <p className="message">{statusMessage}</p>}
      </motion.div>
    </div>
  );
};

export default Contact;
