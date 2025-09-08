import React, { useState, useEffect } from "react";
import "./Form.css";

const Form = ({ refreshTrigger, onRefresh, editFeedback, onUpdateComplete }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Populate form when a feedback is selected for editing
  useEffect(() => {
    if (editFeedback) {
      setName(editFeedback.name);
      setEmail(editFeedback.email);
      setMessage(editFeedback.message);
    } else {
      setName("");
      setEmail("");
      setMessage("");
    }
  }, [editFeedback]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please fill in all fields");
      return;
    }

    try {
      let response;

      if (editFeedback) {
        // Update existing feedback
        response = await fetch(`http://127.0.0.1:8000/feedback/${editFeedback.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message }), // only updating message
        });
      } else {
        // Create new feedback
        response = await fetch("http://127.0.0.1:8000/feedback/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message }),
        });
      }

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setName("");
        setEmail("");
        setMessage("");
        if (editFeedback) {
          onUpdateComplete(); // notify parent that update is done
        } else {
          onRefresh();        // refresh feedback list after new feedback
        }
      } else {
        alert("Failed to submit feedback");
      }
    } catch (error) {
      console.error(error);
      alert("Error submitting feedback");
    }
  };

  return (
    <section id="form" className="form-section">
      <form className="feedback-form" onSubmit={handleSubmit}>
        <h2>{editFeedback ? "Update Feedback" : "Feedback Form"}</h2>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={!!editFeedback} // disable editing name/email on update
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={!!editFeedback}
        />
        <textarea
          placeholder="Your Feedback"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit">{editFeedback ? "Update" : "Submit"}</button>
      </form>
    </section>
  );
};

export default Form;
