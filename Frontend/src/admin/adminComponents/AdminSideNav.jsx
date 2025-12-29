import "./AdminSideNav.css";

import { Link } from "react-router-dom";

function AdminSideNav() {
  const token = localStorage.getItem("adminToken");

  return (
    <>
      <nav className="navbar navbar-expand-sm side-nav">
        <div className="container-fluid">
          <div className="mb-3 d-flex flex-column">
            <a className="navbar-brand" href="#">
              Admin
              <i className="fa-solid fa-apple-whole"></i>
            </a>
            <div className="logo-tagline">Control at Your Fingertips</div>
          </div>
          <button
            className="navbar-toggler d-block d-sm-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav d-flex flex-column">
              <li className="nav-item mb-2">
                <Link className="nav-link" to="/admin/addFruit">
                  <i className="fa-solid fa-plus-square me-2"></i>
                  Add Fruits
                </Link>
              </li>

              <li className="nav-item mb-2">
                <Link className="nav-link" to="/admin/adminAllOrders">
                  <i className="fa-solid fa-receipt me-2"></i>
                  Orders
                </Link>
              </li>
              <li className="nav-item mb-2">
                <Link className="nav-link" to="/admin/allFruits">
                  <i className="fa-solid fa-warehouse me-2"></i>
                  stocks
                </Link>
              </li>
              <li className="nav-item mb-2">
                <Link className="nav-link" to="/admin/notifications">
                  <i className="fa-solid fa-bell me-2"></i>
                  Notification
                </Link>
              </li>

              <li className="nav-item mb-2">
                <Link className="nav-link" to="/admin/adminRegister">
                  <i className="fa-solid fa-right-to-bracket me-2"></i>
                  Register
                </Link>
              </li>

              {!token && (
                <>
                  <li className="nav-item mb-2">
                    <Link className="nav-link" to="/admin/adminLogin">
                      <i className="fa-solid fa-right-to-bracket me-2"></i>
                      Log-in
                    </Link>
                  </li>
                </>
              )}
              {token && (
                <li className="nav-item mb-2">
                  <Link to="/admin/adminLogout" className="nav-link">
                    <i className="fa-solid fa-right-from-bracket me-2"></i>
                    Log-out
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
export default AdminSideNav;
