import React, { useEffect, useState } from "react";
import "./Feedback.css";

const Feedback = ({ refreshTrigger }) => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingMessage, setEditingMessage] = useState("");
  const [showDeleteId, setShowDeleteId] = useState(null);
  const [editWarning, setEditWarning] = useState(""); // Tracks warning

  const fetchFeedbacks = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/feedback/");
      const data = await res.json();
      setFeedbacks(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, [refreshTrigger]);

  const handleLike = async (id) => {
    await fetch(`http://127.0.0.1:8000/feedback/${id}/like`, { method: "POST" });
    fetchFeedbacks();
  };

  const handleDislike = async (id) => {
    await fetch(`http://127.0.0.1:8000/feedback/${id}/dislike`, { method: "POST" });
    fetchFeedbacks();
  };

  const handleDelete = async (id) => {
    await fetch(`http://127.0.0.1:8000/feedback/${id}`, { method: "DELETE" });
    setShowDeleteId(null);
    fetchFeedbacks();
  };

  const handleUpdate = async (id) => {
     if (editingMessage.trim().length < 1) {
    setEditWarning("Feedback cannot be empty!"); // Show warning
    return;
  }
    await fetch(`http://127.0.0.1:8000/feedback/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: editingMessage }),
    });
    setEditingId(null);
    setEditingMessage("");
    setEditWarning(""); 
    fetchFeedbacks();
  };

  const filteredFeedbacks = feedbacks.filter(
    (fb) =>
      fb.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fb.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fb.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="feedback" className="feedback-section">
      <h2>All Feedbacks</h2>

      <input
        type="text"
        placeholder="Search feedback..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {filteredFeedbacks.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "20px" }}>No feedback found.</p>
      ) : (
        <div className="feedback-list">
          {filteredFeedbacks.map((fb) => {
            let timer;

            // Long press to show delete button
            const startPress = () => {
              timer = setTimeout(() => {
                setShowDeleteId(fb.id);
                // Automatically hide delete after 3 seconds
                setTimeout(() => {
                  setShowDeleteId(null);
                }, 3000);
              }, 1000); // 1s long press
            };

            const endPress = () => clearTimeout(timer);

            const handleKeyPress = (e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleUpdate(fb.id);
              }
            };

            const handleRightClick = (e) => {
              e.preventDefault(); // Prevent context menu
              setShowDeleteId(fb.id);
              // Automatically hide delete after 3 seconds
              setTimeout(() => setShowDeleteId(null), 3000);
            };

            return (
              <div
                key={fb.id}
                className="feedback-item"
                onMouseDown={startPress}
                onMouseUp={endPress}
                onMouseLeave={endPress}
                onTouchStart={startPress}
                onTouchEnd={endPress}
                onContextMenu={handleRightClick} // Desktop right-click
              >
                <h4>{fb.name} ({fb.email})</h4>

                {editingId === fb.id ? (
  <>
    <textarea
      value={editingMessage}
      onChange={(e) => setEditingMessage(e.target.value)}
      onKeyDown={(e) => handleKeyPress(e, fb.id)}
      placeholder="Edit feedback..."
    />
    {editWarning && <p className="edit-warning">{editWarning}</p>}
  </>
) : (
  <p onClick={() => { setEditingId(fb.id); setEditingMessage(fb.message); }}>
    {fb.message}
  </p>
)}


                <div className="feedback-actions">
                 <button className="like" onClick={(e) => { e.stopPropagation(); handleLike(fb.id); }}>
    👍 <span className="counter">{fb.likes || 0}</span>
  </button>
  <button className="dislike" onClick={(e) => { e.stopPropagation(); handleDislike(fb.id); }}>
    👎 <span className="counter">{fb.dislikes || 0}</span>
  </button>
  {showDeleteId === fb.id && (
    <button className="delete" onClick={(e) => { e.stopPropagation(); handleDelete(fb.id); }}>
      Delete
    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Feedback;
