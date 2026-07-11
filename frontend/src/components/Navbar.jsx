import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/drivers">
        Delivery System
      </Link>

      <div>
        <Link className="btn btn-light me-2" to="/drivers">
          Drivers
        </Link>

        <Link className="btn btn-light me-2" to="/jobs">
          Jobs
        </Link>

        <Link className="btn btn-light me-2" to="/assign">
          Assign
        </Link>

        <button
          className="btn btn-danger"
          onClick={() => {
            localStorage.clear();
            window.location = "/";
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;