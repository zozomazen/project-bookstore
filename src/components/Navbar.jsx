import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">📚 Bookstore</Link>

        {/* زرار القائمة الجانبية للموبايل */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* قائمة الروابط */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/buy">شراء</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/borrow">استعارة</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/cart">عربة الشراء</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/wishlist">المفضلة</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
