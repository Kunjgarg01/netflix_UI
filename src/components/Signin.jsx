import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signin({ onSubmit }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(username);
    navigate('/');
  };

  return (
    <div className="signin-page">
      <div className="signin-card">
        <h1>Sign In</h1>
        <form onSubmit={handleSubmit} className="signin-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="signin-submit-btn">Sign In</button>
        </form>
        <p className="back-link" onClick={() => navigate('/signin-options')}>← Back to options</p>
      </div>
    </div>
  );
}