import { useNavigate } from "react-router-dom";

export default function SigninOptions() {
  const navigate = useNavigate();

  return (
    <div className="signin-options">
      <div className="signin-card">
        <h1>Sign In</h1>
        <p>Choose how you'd like to proceed</p>
        <button className="signin-option-btn" onClick={() => navigate('/signin')}>Sign In</button>
        <button className="guest-btn" onClick={() => navigate('/')}>Continue as Guest</button>
      </div>
    </div>
  );
}