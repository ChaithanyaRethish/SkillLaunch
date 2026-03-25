import React, { useMemo } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const BookIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '18px', height: '18px', marginRight: '10px' }}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const LEARNER_LINKS = [
  { label: "Resources", to: "/resources", icon: <BookIcon /> },
  { label: "Browse Resources", to: "/browse" },
  { label: "Alumni Contacts", to: "/alumni" },
  { label: "Placement Journeys", to: "/journeys" },
  { label: "Coding Questions", to: "/coding" },
  { label: "Questions", to: "/questions" },
  { label: "Progress", to: "/progress" },
  { label: "History", to: "/history" },
  { label: "Notifications", to: "/notifications" },
  { label: "Profile", to: "/profile" },
  { label: "Settings", to: "/settings" },
];

const PROVIDER_LINKS = [
  { label: "Dashboard", to: "/provider/dashboard" },
  { label: "Questions", to: "/questions" },
  { label: "Upload", to: "/upload" },
  { label: "My Uploads", to: "/my-uploads" },
  { label: "Feedback", to: "/provider-feedback" },
];

const ADMIN_LINKS = [
  { label: "Dashboard", to: "/admin/dashboard" },
  { label: "Manage Users", to: "/admin/users" },
  { label: "Approve Content", to: "/admin/approve" },
  { label: "Reports", to: "/admin/reports" },
];

const Sidebar = () => {
  const { role } = useAuth();

  const { links, title } = useMemo(() => {
    if (role === "admin") {
      return { links: ADMIN_LINKS, title: "Admin Menu" };
    }
    if (role === "provider") {
      return { links: PROVIDER_LINKS, title: "Provider Menu" };
    }
    return { links: LEARNER_LINKS, title: "Learner Menu" };
  }, [role]);

  return (
    <aside className="learner-sidebar">
      <style>
        {`
          .learner-sidebar {
            width: 240px;
            min-height: 100%;
            background: #0f172a;
            color: #e2e8f0;
            padding: 1rem;
            box-sizing: border-box;
          }

          .sidebar-title {
            margin: 0 0 1rem;
            font-size: 1rem;
            color: #ffffff;
          }

          .sidebar-nav {
            display: grid;
            gap: 0.5rem;
          }

          .sidebar-link {
            display: flex;
            align-items: center;
            text-decoration: none;
            color: #cbd5e1;
            padding: 0.6rem 0.8rem;
            border-radius: 8px;
            font-size: 0.95rem;
            transition: background 0.2s ease, color 0.2s ease;
          }

          .sidebar-link:hover {
            background: #1e293b;
            color: #ffffff;
          }

          .sidebar-link.active {
            background: #2563eb;
            color: #ffffff;
            font-weight: 600;
          }

          @media (max-width: 900px) {
            .learner-sidebar {
              width: 100%;
            }
          }
        `}
      </style>

      <h3 className="sidebar-title">{title}</h3>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            {link.icon && link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
