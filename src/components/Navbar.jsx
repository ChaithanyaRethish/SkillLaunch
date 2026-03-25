import React from "react";
import { useNavigate } from "react-router-dom";
import authService from "../services/auth.service";

const Navbar = () => {
  const navigate = useNavigate();
  const currentUser =
    authService.getCurrentUser() ||
    JSON.parse(localStorage.getItem("user") || "null") ||
    {};

  const handleLogout = async () => {
    await authService.logout();
    localStorage.removeItem("user");
    localStorage.removeItem("skilllaunch_current_user");
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0.9rem 1rem",
        borderBottom: "1px solid #e2e8f0",
        background: "#ffffff",
      }}
    >
      <h2 style={{ margin: 0, fontSize: "1.1rem" }}>SkillLaunch</h2>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <span
          style={{
            fontSize: "0.9rem",
            fontWeight: 600,
            color: "#334155",
          }}
        >
          {currentUser.name || "User"}
        </span>
        <button
          type="button"
          onClick={handleLogout}
          style={{
            border: "none",
            borderRadius: "8px",
            padding: "0.45rem 0.8rem",
            background: "#ef4444",
            color: "#ffffff",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
