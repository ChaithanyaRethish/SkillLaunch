import React from "react";

const Dashboard = () => {
  const adminStats = [
    { label: "Total Users", value: 1240, color: "#2563eb" },
    { label: "Total Resources", value: 386, color: "#0f172a" },
    { label: "Pending Approvals", value: 29, color: "#f59e0b" },
    { label: "Open Reports", value: 12, color: "#dc2626" },
  ];

  const reportsOverview = [
    {
      id: 1,
      category: "Content Issue",
      count: 5,
      trend: "Up from last week",
    },
    {
      id: 2,
      category: "User Behavior",
      count: 3,
      trend: "Stable",
    },
    {
      id: 3,
      category: "Technical Error",
      count: 4,
      trend: "Down from last week",
    },
  ];

  return (
    <div className="admin-dashboard">
      <style>
        {`
          .admin-dashboard {
            max-width: 1100px;
            margin: 0 auto;
            padding: 1rem;
            color: #0f172a;
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          }

          .admin-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            box-shadow: 0 8px 22px rgba(15, 23, 42, 0.06);
          }

          .header {
            padding: 1rem 1.1rem;
            margin-bottom: 1rem;
            background: linear-gradient(135deg, #f8fafc, #ffffff);
          }

          .header h2 {
            margin: 0;
            font-size: 1.35rem;
          }

          .header p {
            margin: 0.4rem 0 0;
            color: #64748b;
            font-size: 0.9rem;
          }

          .stats-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 0.75rem;
            margin-bottom: 1rem;
          }

          .stat-item {
            padding: 1rem;
          }

          .stat-label {
            margin: 0;
            color: #64748b;
            font-size: 0.88rem;
          }

          .stat-value {
            margin: 0.35rem 0 0;
            font-size: 1.5rem;
            font-weight: 700;
          }

          .reports-section {
            padding: 1rem;
          }

          .section-title {
            margin: 0 0 0.7rem;
            font-size: 1rem;
            color: #1e293b;
          }

          .reports-list {
            display: grid;
            gap: 0.65rem;
          }

          .report-item {
            border: 1px solid #e2e8f0;
            background: #f8fafc;
            border-radius: 10px;
            padding: 0.75rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.7rem;
          }

          .report-name {
            margin: 0;
            font-size: 0.92rem;
            font-weight: 600;
          }

          .report-trend {
            margin: 0.2rem 0 0;
            color: #64748b;
            font-size: 0.8rem;
          }

          .report-count {
            background: #e2e8f0;
            color: #1e293b;
            border-radius: 999px;
            padding: 0.2rem 0.55rem;
            font-size: 0.78rem;
            font-weight: 700;
            white-space: nowrap;
          }

          @media (max-width: 900px) {
            .stats-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          @media (max-width: 620px) {
            .stats-grid {
              grid-template-columns: 1fr;
            }

            .report-item {
              flex-direction: column;
              align-items: flex-start;
            }
          }
        `}
      </style>

      <section className="header admin-card">
        <h2>Admin Dashboard</h2>
        <p>Platform metrics, moderation queue, and report status overview.</p>
      </section>

      <section className="stats-grid">
        {adminStats.map((item) => (
          <article className="stat-item admin-card" key={item.label}>
            <p className="stat-label">{item.label}</p>
            <p className="stat-value" style={{ color: item.color }}>
              {item.value}
            </p>
          </article>
        ))}
      </section>

      <section className="reports-section admin-card">
        <h3 className="section-title">Reports Overview</h3>
        <div className="reports-list">
          {reportsOverview.map((report) => (
            <div className="report-item" key={report.id}>
              <div>
                <p className="report-name">{report.category}</p>
                <p className="report-trend">{report.trend}</p>
              </div>
              <span className="report-count">{report.count} open</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
