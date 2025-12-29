import { Link } from "react-router-dom";
import { useState } from "react";
import CartCount from "../userPages/CartCount";
import "./UserNav.css";

function UserNav() {
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("userToken");

  return (
    <nav className="navbar navbar-expand-lg usernav">
      <div className="container-fluid">
        <div className="d-flex flex-column">
          <a className="navbar-brand" href="#">
            FruitsHub
            <i className="fa-solid fa-apple-whole"></i>
          </a>
          <div className="logo-tagline">Fruits at Your Fingertips</div>
        </div>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-lg-0 mt-3 mt-lg-0">
            <li className="nav-item">
              <Link to="/user/allFruits" className="nav-link mb-2 mb-lg-0">
                <i className="fa-solid fa-store me-1"></i>
                Shop Fruits
              </Link>
            </li>

            {!token && (
              <>
                <li className="nav-item mb-2 mb-lg-0">
                  <Link to="/user/signup" className="nav-link">
                    <i className="fa-solid fa-user-plus me-1"></i>
                    Sign-up
                  </Link>
                </li>
                <li className="nav-item mb-2 mb-lg-0">
                  <Link to="/user/login" className="nav-link">
                    <i className="fa-solid fa-right-to-bracket me-1"></i>
                    Log-in
                  </Link>
                </li>
              </>
            )}

            {token && (
              <li className="nav-item mb-2 mb-lg-0">
                <Link to="/user/logout" className="nav-link">
                  <i className="fa-solid fa-right-from-bracket me-1"></i>
                  Log-out
                </Link>
              </li>
            )}

            <li className="nav-item mb-2 mb-lg-0">
              <Link to="/user/cart" className="nav-link position-relative">
                <i className="fa-solid fa-cart-shopping me-1"></i>

                <CartCount />
              </Link>
            </li>
            <li className="nav-link mb-2 mb-lg-0">
              <Link to="/user/orders" className="nav-link">
                Your Orders
              </Link>
            </li>
          </ul>

          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)} // Update search state
            />

            <Link to={`/user/search/${search}`}>
              <button className="btn btn-outline-success" type="button">
                Search
              </button>
            </Link>
          </form>
        </div>
      </div>
    </nav>
  );
}
export default UserNav;
