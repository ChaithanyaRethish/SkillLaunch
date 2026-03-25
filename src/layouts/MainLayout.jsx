import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  const { pathname } = useLocation();
  const isLanding = pathname === "/";

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {!isLanding && <Navbar />}
      <main style={{ flex: 1, padding: isLanding ? 0 : "1rem" }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
