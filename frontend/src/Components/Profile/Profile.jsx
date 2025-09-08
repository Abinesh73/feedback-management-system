import React, { useState, useEffect, useRef } from "react";
import './Profile.css';

const Profile = () => {
  const [profile, setProfile] = useState({
    username: "",
    email: "",
    phone: "",
    avatarFile: null,        // File object for upload
    avatarPreview: "",       // Base64 preview or backend URL
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const userId = localStorage.getItem("user_id");
  const token = localStorage.getItem("access_token");

  const fileInputRef = useRef(null); // Ref for hidden file input

  // ------------------ Fetch profile ------------------
  useEffect(() => {
    if (!userId) {
      setMessage("No user logged in.");
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://127.0.0.1:8000/profile/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to load profile");

        const data = await res.json();

        setProfile({
          username: data.username,
          email: data.email,
          phone: data.phone || "",
          avatarFile: null,
          avatarPreview: data.avatar ? `/uploads/${data.avatar.split("/").pop()}` : "",
        });
      } catch (err) {
        setMessage(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId, token]);

  // ------------------ Handle text input changes ------------------
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // ------------------ Handle avatar selection ------------------
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(prev => ({
          ...prev,
          avatarFile: file,
          avatarPreview: reader.result, // Show preview immediately
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // ------------------ Click avatar to open file picker ------------------
  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  // ------------------ Save profile ------------------
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("username", profile.username);
      formData.append("phone", profile.phone || "");
      if (profile.avatarFile) formData.append("avatar", profile.avatarFile);

      const res = await fetch(`http://127.0.0.1:8000/profile/${userId}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to update profile");

      const updated = await res.json();

      setProfile({
        username: updated.username,
        phone: updated.phone || "",
        email: updated.email,
        avatarFile: null,
        avatarPreview: updated.avatar ? `/uploads/${updated.avatar.split("/").pop()}` : profile.avatarPreview,
      });

      setMessage("Profile updated successfully ✅");
    } catch (err) {
      setMessage(err.message);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>My Profile</h2>

        {message && (
          <p className={`message ${message.toLowerCase().includes("failed") ? "error" : ""}`}>
            {message}
          </p>
        )}

        <form onSubmit={handleSave}>
          {/* Avatar */}
         <div className="avatar-upload">
  <label htmlFor="avatarInput" className="avatar-circle">
    {profile.avatarPreview ? (
      <img
        src={profile.avatarPreview.startsWith("data:")
          ? profile.avatarPreview
          : `http://127.0.0.1:8000${profile.avatarPreview}`}
        alt="Avatar Preview"
        className="avatar-preview"
      />
    ) : (
      <span>+</span>  // Optional: show "+" icon if no avatar
    )}
  </label>
  <input
    id="avatarInput"
    type="file"
    accept="image/*"
    onChange={handleAvatarChange}
    style={{ display: "none" }}
  />
</div>

          {/* Email */}
          <div className="form-group">
            <label>Email (not editable):</label>
            <input type="email" value={profile.email} disabled />
          </div>

          {/* Username */}
          <div className="form-group">
            <label>Username:</label>
            <input
              type="text"
              name="username"
              value={profile.username}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone:</label>
            <input
              type="text"
              name="phone"
              value={profile.phone || ""}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="save-btn">Save Changes</button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
