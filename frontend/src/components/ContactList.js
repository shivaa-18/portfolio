import React, { useEffect, useState } from "react";
import { getAllContacts, deleteContact } from "../api/contactApi";
import "../assets/css/ContactList.css";
import { MdDelete } from "react-icons/md";

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContacts = async () => {
    try {
      const data = await getAllContacts();
      setContacts(data);
    } catch (err) {
      setError("Failed to fetch contact messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      try {
        await deleteContact(id);
        setContacts((prev) => prev.filter((contact) => contact._id !== id));
      } catch (err) {
        alert("Failed to delete contact");
      }
    }
  };

  if (loading) return <div className="loader"></div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="contact-list-container">
      <h2>Contact Messages</h2>
      <div className="custom-table">
        <div className="table-header">
          <div>Sr No.</div>
          <div>Name</div>
          <div>Phone</div>
          <div>Email</div>
          <div>Message</div>
          <div>Date Submitted</div>
          <div>Action</div>
        </div>
        {contacts.map((contact, index) => (
          <div className="table-row" key={contact._id}>
            <div>{index + 1}</div>
            <div>{contact.name}</div>
            <div>{contact.phone}</div>
            <div>{contact.email}</div>
            <div>{contact.message}</div>
            <div>{new Date(contact.createdAt).toLocaleString()}</div>
            <div className="del-btn" onClick={() => handleDelete(contact._id)}>
              <MdDelete size={24} style={{ cursor: "pointer" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactList;
