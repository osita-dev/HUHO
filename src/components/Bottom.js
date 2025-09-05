import { AiFillHome, AiOutlineSearch, AiOutlineUser } from "react-icons/ai";
import { Link, useLocation } from "react-router-dom";

export default function Bottom() {
  const location = useLocation();

  return (
    <nav className="bottom--navbar">
      <div className="bottom--nav-container">
        <Link to="/" className="link--style">
          <button
            className={`bottom--nav-item ${
              location.pathname === "/" ? "active" : ""
            }`}
          >
            <AiFillHome className="bottom--nav-icon" />
            <span className="bottom--nav-label">Home</span>
          </button>
        </Link>

        <Link to="#" className="link--style">
          <button
            className={`bottom--nav-item ${
              location.pathname === "/search" ? "active" : ""
            }`}
          >
            <AiOutlineSearch className="bottom--nav-icon" />
            <span className="bottom--nav-label">Search</span>
          </button>
        </Link>

        <Link to="/profile" className="link--style">
          <button
            className={`bottom--nav-item ${
              location.pathname === "/profile" ? "active" : ""
            }`}
          >
            <AiOutlineUser className="bottom--nav-icon" />
            <span className="bottom--nav-label">Profile</span>
          </button>
        </Link>
      </div>
    </nav>
  );
}
