import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const uploadStats = [
    { label: "Total Uploads", value: 24, color: "#0f172a" },
    { label: "Approved", value: 17, color: "#16a34a" },
    { label: "Pending", value: 7, color: "#f59e0b" },
  ];

  const recentUploads = [
    {
      id: 1,
      title: "DSA Crash Course - Week 1",
      category: "Video",
      uploadedOn: "Mar 22, 2026",
      status: "Approved",
    },
    {
      id: 2,
      title: "Aptitude Practice Set: Percentages",
      category: "Practice",
      uploadedOn: "Mar 21, 2026",
      status: "Pending",
    },
    {
      id: 3,
      title: "CS Core Notes - DBMS Essentials",
      category: "PDF",
      uploadedOn: "Mar 20, 2026",
      status: "Approved",
    },
  ];

  const statusClass = (status) => {
    if (status === "Approved") return "status-approved";
    return "status-pending";
  };

  return (
    <div className="provider-dashboard">
      <style>
        {`
          .provider-dashboard {
            max-width: 1100px;
            margin: 0 auto;
            padding: 1rem;
            color: #0f172a;
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          }

          .dash-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
          }

          .head {
            padding: 1rem 1.1rem;
            margin-bottom: 1rem;
            background: linear-gradient(135deg, #eff6ff, #ffffff);
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
            flex-wrap: wrap;
          }

          .head h2 {
            margin: 0;
            font-size: 1.35rem;
          }

          .head p {
            margin: 0.35rem 0 0;
            color: #64748b;
            font-size: 0.9rem;
          }

          .action-btn {
            border: none;
            background: #2563eb;
            color: #ffffff;
            padding: 0.6rem 1rem;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
          }

          .action-btn:hover {
            background: #1d4ed8;
          }

          .stats-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.75rem;
            margin-bottom: 1rem;
          }

          .stat-item {
            padding: 1rem;
          }

          .stat-label {
            margin: 0;
            color: #64748b;
            font-size: 0.9rem;
          }

          .stat-value {
            margin: 0.35rem 0 0;
            font-size: 1.55rem;
            font-weight: 700;
          }

          .section-title {
            margin: 0 0 0.7rem;
            font-size: 1rem;
            color: #1e293b;
          }

          .uploads-card {
            padding: 1rem;
          }

          .uploads-list {
            display: grid;
            gap: 0.7rem;
          }

          .upload-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.8rem;
            padding: 0.75rem;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            background: #f8fafc;
          }

          .upload-title {
            margin: 0;
            font-size: 0.95rem;
            font-weight: 600;
          }

          .upload-meta {
            margin: 0.25rem 0 0;
            color: #64748b;
            font-size: 0.82rem;
          }

          .status {
            font-size: 0.78rem;
            font-weight: 600;
            padding: 0.2rem 0.55rem;
            border-radius: 999px;
            white-space: nowrap;
          }

          .status-approved {
            color: #166534;
            background: #dcfce7;
          }

          .status-pending {
            color: #92400e;
            background: #fef3c7;
          }

          @media (max-width: 760px) {
            .stats-grid {
              grid-template-columns: 1fr;
            }

            .upload-item {
              flex-direction: column;
              align-items: flex-start;
            }
          }
        `}
      </style>

      <section className="head dash-card">
        <div>
          <h2>Provider Dashboard</h2>
          <p>Track content performance and publish new learning resources.</p>
        </div>
        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
          <Link className="action-btn" to="/questions" style={{ textDecoration: "none" }}>
            Answer questions
          </Link>
          <button className="action-btn" type="button">
            Upload New Content
          </button>
        </div>
      </section>

      <section className="stats-grid">
        {uploadStats.map((item) => (
          <article className="stat-item dash-card" key={item.label}>
            <p className="stat-label">{item.label}</p>
            <p className="stat-value" style={{ color: item.color }}>
              {item.value}
            </p>
          </article>
        ))}
      </section>

      <section className="uploads-card dash-card">
        <h3 className="section-title">Recent Uploads</h3>
        <div className="uploads-list">
          {recentUploads.map((item) => (
            <div className="upload-item" key={item.id}>
              <div>
                <p className="upload-title">{item.title}</p>
                <p className="upload-meta">
                  {item.category} • Uploaded on {item.uploadedOn}
                </p>
              </div>
              <span className={`status ${statusClass(item.status)}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
