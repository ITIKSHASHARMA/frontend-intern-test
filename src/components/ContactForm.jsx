import React, { useState } from "react";
import axios from "axios";
import "./ContactForm.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");       // For error messages
  const [success, setSuccess] = useState(false);  // For success message

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- Frontend validation ---
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setStatus("Please fill all fields");
      setSuccess(false);
      return;
    }

    const cleanPhone = formData.phone.replace(/\D/g, ""); // remove non-digit chars
    if (cleanPhone.length !== 10) {
      setStatus("Phone number must be exactly 10 digits");
      setSuccess(false);
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus("Invalid email address");
      setSuccess(false);
      return;
    }

    // 🔹 Debug: log form data before submission
    console.log("Submitting:", { ...formData, phone: cleanPhone });

    try {
      const res = await axios.post(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        { ...formData, phone: cleanPhone }
      );

      // Consider 200–299 as success
      if (res.status >= 200 && res.status < 300) {
        setSuccess(true);            // show success message
        setStatus("");               // clear any error
        setFormData({ name: "", email: "", phone: "", message: "" });

        // Optional: hide success after 5 seconds
        // setTimeout(() => setSuccess(false), 5000);
      }
    } catch (error) {
      console.error(error);
      setStatus("Submission failed. Try again!");
      setSuccess(false);
    }
  };

  return (
    <div className="form-container">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Contact Us</h2>

        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />

        <label>Phone</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          maxLength="10"
        />

        <label>Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Enter your message"
        />

        <button type="submit">Submit</button>

        {/* Error message */}
        {status && <p className="status-text error">{status}</p>}

        {/* Success message */}
        {success && <p className="status-text success">Form Submitted Successfully!</p>}
      </form>
    </div>
  );
}
