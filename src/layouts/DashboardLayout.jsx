import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export function DashboardChrome({ children }) {
  return (
    <div className="dashboard-layout">
      <style>
        {`
          .dashboard-layout {
            min-height: 100vh;
            display: flex;
            background: #f8fafc;
            color: #0f172a;
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          }

          .dashboard-main {
            flex: 1;
            display: flex;
            flex-direction: column;
            min-width: 0;
          }

          .dashboard-content {
            padding: 1rem;
            flex: 1;
            overflow: auto;
          }

          @media (max-width: 900px) {
            .dashboard-layout {
              flex-direction: column;
            }
          }
        `}
      </style>

      <Sidebar />

      <div className="dashboard-main">
        <Navbar />

        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  );
}

const DashboardLayout = () => (
  <DashboardChrome>
    <Outlet />
  </DashboardChrome>
);

export default DashboardLayout;
