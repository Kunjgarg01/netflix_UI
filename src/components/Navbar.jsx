import { Link } from "react-router-dom";

export default function Navbar({ onFilter, onSignIn }) {
  return (
    <div className="navbar">
      <div className="nav-menu">
        <button onClick={() => onFilter("all")}>Home</button>
        <button onClick={() => onFilter("TV")}>TV Shows</button>
        <button onClick={() => onFilter("Movie")}>Movies</button>
        <button onClick={() => onFilter("Game")}>Video Games</button>
      </div>
      <Link to="/signin-options" className="signin-btn">Sign In</Link>
    </div>
  );
}