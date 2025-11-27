import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="navbar bg-base-300 px-6">
      <div className="flex-1">
        <Link to="/dashboard" className="text-xl font-bold">
          Library System
        </Link>
      </div>

      <div className="flex gap-4 items-center">

        <Link to="/books" className="link link-hover">
          Books
        </Link>

        <Link to="/issue-book" className="link link-hover">
          Issue
        </Link>

        <Link to="/return-book" className="link link-hover">
          Return
        </Link>

        <Link to="/finepay" className="link link-hover">
          Fine
        </Link>

        <Link to="/membership" className="link link-hover">
          Membership
        </Link>

        {role === "admin" && (
          <>
            <Link to="/add-book" className="link link-hover">
              Add Book
            </Link>

            <Link to="/update-book" className="link link-hover">
              Update Book
            </Link>

            <Link to="/users" className="link link-hover">
              Users
            </Link>
          </>
        )}

        <button className="btn btn-error btn-sm" onClick={handleLogout}>
          Logout
        </button>

      </div>
    </div>
  );
};

export default Navbar;
