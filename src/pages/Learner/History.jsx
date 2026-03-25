import React from "react";

const History = () => {
  const historyData = [
    {
      id: 1,
      title: "Arrays and Strings - Interview Patterns",
      date: "Mar 20, 2026",
      status: "Completed",
    },
    {
      id: 2,
      title: "Quantitative Aptitude: Time & Work",
      date: "Mar 19, 2026",
      status: "In Progress",
    },
    {
      id: 3,
      title: "Operating Systems Quick Revision",
      date: "Mar 17, 2026",
      status: "Completed",
    },
    {
      id: 4,
      title: "HR Interview Question Bank",
      date: "Mar 15, 2026",
      status: "Saved",
    },
  ];

  const getStatusClass = (status) => {
    if (status === "Completed") return "status-completed";
    if (status === "In Progress") return "status-progress";
    return "status-saved";
  };

  return (
    <div className="learner-history">
      <style>
        {`
          .learner-history {
            max-width: 980px;
            margin: 0 auto;
            padding: 1rem;
            color: #0f172a;
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          }

          .history-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            box-shadow: 0 8px 22px rgba(15, 23, 42, 0.06);
            overflow: hidden;
          }

          .history-head {
            padding: 1rem 1.1rem;
            border-bottom: 1px solid #e2e8f0;
            background: linear-gradient(135deg, #f8fafc, #ffffff);
          }

          .history-head h2 {
            margin: 0;
            font-size: 1.25rem;
          }

          .history-head p {
            margin: 0.4rem 0 0;
            color: #64748b;
            font-size: 0.9rem;
          }

          .history-table {
            width: 100%;
            border-collapse: collapse;
          }

          .history-table th,
          .history-table td {
            text-align: left;
            padding: 0.85rem 1.1rem;
            border-bottom: 1px solid #f1f5f9;
            font-size: 0.92rem;
          }

          .history-table th {
            color: #475569;
            font-weight: 600;
            background: #f8fafc;
          }

          .history-table tr:hover td {
            background: #f8fafc;
          }

          .status-badge {
            display: inline-block;
            padding: 0.22rem 0.6rem;
            border-radius: 999px;
            font-size: 0.78rem;
            font-weight: 600;
          }

          .status-completed {
            background: #dcfce7;
            color: #166534;
          }

          .status-progress {
            background: #dbeafe;
            color: #1d4ed8;
          }

          .status-saved {
            background: #fef3c7;
            color: #92400e;
          }

          .mobile-list {
            display: none;
            padding: 0.85rem;
          }

          .mobile-item {
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            padding: 0.75rem;
            margin-bottom: 0.7rem;
            background: #ffffff;
          }

          .mobile-item h4 {
            margin: 0 0 0.45rem;
            font-size: 0.95rem;
          }

          .mobile-meta {
            margin: 0;
            color: #64748b;
            font-size: 0.84rem;
          }

          @media (max-width: 760px) {
            .history-table {
              display: none;
            }

            .mobile-list {
              display: block;
            }
          }
        `}
      </style>

      <div className="history-card">
        <div className="history-head">
          <h2>Resource History</h2>
          <p>Previously accessed materials and learning progress.</p>
        </div>

        <table className="history-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date Accessed</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {historyData.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.date}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(item.status)}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mobile-list">
          {historyData.map((item) => (
            <div className="mobile-item" key={item.id}>
              <h4>{item.title}</h4>
              <p className="mobile-meta">Date: {item.date}</p>
              <p className="mobile-meta">
                Status:{" "}
                <span className={`status-badge ${getStatusClass(item.status)}`}>
                  {item.status}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default History;
