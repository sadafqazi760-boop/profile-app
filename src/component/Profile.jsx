import { useState } from "react";
import NameImg from "../assets/Name.jpeg";

function Profile({ name, age, course, city }) {

  const [profileName, setProfileName] = useState(name);
  const [newName, setNewName] = useState("");
  const [message, setMessage] = useState("");

  const changeName = () => {
    if (newName.trim() !== "") {
      setProfileName(newName);
      setNewName("");
      setMessage("Name changed successfully!");
    }
  };

  return (
    <div className="profile-card">

      <div className="profile-top"></div>

      <img
        className="profile-img"
        src={NameImg}
        alt="Profile"
      />

      <h2>{profileName}</h2>

      <p className="role">Frontend Developer</p>

      <div className="profile-info">

        <div className="info-row">
          <span>👤</span>
          <p>
            Age: <strong>{age}</strong>
          </p>
        </div>

        <div className="info-row">
          <span>🎓</span>
          <p>
            Course: <strong>{course}</strong>
          </p>
        </div>

        <div className="info-row">
          <span>📍</span>
          <p>
            City: <strong>{city}</strong>
          </p>
        </div>

        <div className="info-row">
          <span>💜</span>
          <p>
            Loves: <strong>React JS</strong>
          </p>
        </div>

      </div>

      <input
        className="name-input"
        type="text"
        placeholder="Enter your new name"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
      />

      <button
        className="change-btn"
        onClick={changeName}
      >
        ✎ Change Name
      </button>

      {message && (
        <div className="success-message">
          ✓ {message}
        </div>
      )}

    </div>
  );
}

export default Profile;