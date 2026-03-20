import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();

  const { token, setToken , userData } = useContext(AppContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");              // ✅ string empty
    setDropdownOpen(false);
    navigate("/");             // ✅ redirect after logout
  };

  return (
    <div className="my-navbar">
      <img
        src={assets.logo}
        alt="Logo"
        className="image"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
      />

      <ul className="navbar-links">
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            HOME
          </NavLink>
          <hr className="link-divider" />
        </li>

        <li>
          <NavLink
            to="/doctors"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            ALL DOCTORS
          </NavLink>
          <hr className="link-divider" />
        </li>

        <li>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            ABOUT
          </NavLink>
          <hr className="link-divider" />
        </li>

        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            CONTACT
          </NavLink>
          <hr className="link-divider" />
        </li>
      </ul>

      <div className="button">
        {!token ? (
          <button
            onClick={() => navigate("/login")}
            className="create-btn button"
          >
            Create Account
          </button>
        ) : (
          <div className="icon relative">
            <div
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="naving"
            >
              <img
                className="icon1"
                src={userData?.image || assets.profile_icon}
                alt="profile"
              />
              
              <img
                className="icon2"
                src={assets.dropdown_icon}
                alt="dropdown"
              />
            </div>

            {dropdownOpen && (
              <div className="my-dropdown profile_drop">
                <p onClick={() => navigate("/my-profile")}>My Profile</p>
                <p onClick={() => navigate("/my-appointments")}>
                  My Appointments
                </p>
                <p onClick={logout}>Logout</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
