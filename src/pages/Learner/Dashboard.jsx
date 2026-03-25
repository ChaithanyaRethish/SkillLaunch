import React from "react";

const Dashboard = () => {
  const user = {
    name: "Keert",
  };

  const progressStats = [
    { label: "Completed", value: 8, color: "#16a34a" },
    { label: "Ongoing", value: 3, color: "#2563eb" },
    { label: "Pending", value: 5, color: "#f59e0b" },
  ];

  const recentActivities = [
    {
      id: 1,
      title: "Finished Aptitude Basics - Module 4",
      time: "Today, 10:30 AM",
    },
    {
      id: 2,
      title: "Scored 82% in Mock Interview Quiz",
      time: "Yesterday, 6:10 PM",
    },
    {
      id: 3,
      title: "Started Data Structures for Placements",
      time: "2 days ago",
    },
  ];

  const recommendedResources = [
    {
      id: 1,
      title: "Top 50 HR Interview Questions",
      type: "Article",
      duration: "15 min read",
    },
    {
      id: 2,
      title: "Aptitude Speed Practice Set",
      type: "Practice",
      duration: "20 questions",
    },
    {
      id: 3,
      title: "System Design for Freshers",
      type: "Video",
      duration: "45 min",
    },
  ];

  return (
    <div className="learner-dashboard">
      <style>
        {`
          .learner-dashboard {
            padding: 1rem;
            max-width: 1100px;
            margin: 0 auto;
            color: #0f172a;
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          }

          .dashboard-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05);
          }

          .welcome {
            padding: 1.2rem;
            margin-bottom: 1rem;
            background: linear-gradient(135deg, #eff6ff, #ffffff);
          }

          .welcome h2 {
            margin: 0;
            font-size: 1.45rem;
          }

          .welcome p {
            margin: 0.45rem 0 0;
            color: #475569;
          }

          .section {
            margin-bottom: 1rem;
          }

          .section-title {
            font-size: 1rem;
            margin: 0 0 0.75rem;
            color: #1e293b;
          }

          .progress-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.75rem;
          }

          .progress-item {
            padding: 1rem;
          }

          .progress-label {
            margin: 0;
            color: #64748b;
            font-size: 0.9rem;
          }

          .progress-value {
            margin: 0.35rem 0 0;
            font-size: 1.55rem;
            font-weight: 700;
          }

          .list-card {
            padding: 1rem;
          }

          .list {
            display: grid;
            gap: 0.7rem;
          }

          .list-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            padding: 0.75rem;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            background: #f8fafc;
          }

          .item-title {
            margin: 0;
            font-size: 0.95rem;
            font-weight: 600;
          }

          .item-sub {
            margin: 0.2rem 0 0;
            color: #64748b;
            font-size: 0.82rem;
          }

          .item-meta {
            color: #334155;
            font-size: 0.82rem;
            white-space: nowrap;
          }

          @media (max-width: 768px) {
            .progress-grid {
              grid-template-columns: 1fr;
            }

            .list-item {
              flex-direction: column;
              align-items: flex-start;
            }
          }
        `}
      </style>

      <section className="welcome dashboard-card">
        <h2>Welcome back, {user.name}!</h2>
        <p>Stay consistent today. Your placement journey is on track.</p>
      </section>

      <section className="section">
        <h3 className="section-title">Progress Overview</h3>
        <div className="progress-grid">
          {progressStats.map((item) => (
            <article className="progress-item dashboard-card" key={item.label}>
              <p className="progress-label">{item.label}</p>
              <p className="progress-value" style={{ color: item.color }}>
                {item.value}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h3 className="section-title">Recent Activity</h3>
        <div className="list-card dashboard-card">
          <div className="list">
            {recentActivities.map((activity) => (
              <div className="list-item" key={activity.id}>
                <div>
                  <p className="item-title">{activity.title}</p>
                  <p className="item-sub">Learning Activity</p>
                </div>
                <span className="item-meta">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <h3 className="section-title">Recommended Resources</h3>
        <div className="list-card dashboard-card">
          <div className="list">
            {recommendedResources.map((resource) => (
              <div className="list-item" key={resource.id}>
                <div>
                  <p className="item-title">{resource.title}</p>
                  <p className="item-sub">{resource.type}</p>
                </div>
                <span className="item-meta">{resource.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
