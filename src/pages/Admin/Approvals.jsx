import React from "react";

const Approvals = () => {
  const submittedResources = [
    {
      id: 1,
      title: "DSA Interview Patterns - Binary Search",
      provider: "CodeMentor Academy",
      submittedOn: "Mar 22, 2026",
      category: "Video",
    },
    {
      id: 2,
      title: "Aptitude Practice Set: Time and Distance",
      provider: "PrepMaster Hub",
      submittedOn: "Mar 21, 2026",
      category: "Practice",
    },
    {
      id: 3,
      title: "Operating Systems Revision Notes",
      provider: "Campus Learn",
      submittedOn: "Mar 20, 2026",
      category: "PDF",
    },
    {
      id: 4,
      title: "Mock Interview Session - HR Round",
      provider: "Placement Boost",
      submittedOn: "Mar 19, 2026",
      category: "Session",
    },
  ];

  return (
    <div className="approvals-page">
      <style>
        {`
          .approvals-page {
            max-width: 1080px;
            margin: 0 auto;
            padding: 1rem;
            color: #0f172a;
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          }

          .approval-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
            overflow: hidden;
          }

          .approval-head {
            padding: 1rem 1.1rem;
            border-bottom: 1px solid #e2e8f0;
            background: linear-gradient(135deg, #f8fafc, #ffffff);
          }

          .approval-head h2 {
            margin: 0;
            font-size: 1.25rem;
          }

          .approval-head p {
            margin: 0.4rem 0 0;
            color: #64748b;
            font-size: 0.9rem;
          }

          .approval-table {
            width: 100%;
            border-collapse: collapse;
          }

          .approval-table th,
          .approval-table td {
            text-align: left;
            padding: 0.85rem 1.1rem;
            border-bottom: 1px solid #f1f5f9;
            font-size: 0.9rem;
          }

          .approval-table th {
            color: #475569;
            background: #f8fafc;
            font-weight: 600;
          }

          .approval-table tr:hover td {
            background: #f8fafc;
          }

          .action-group {
            display: flex;
            gap: 0.45rem;
            flex-wrap: wrap;
          }

          .btn {
            border: none;
            border-radius: 8px;
            padding: 0.35rem 0.65rem;
            font-size: 0.78rem;
            font-weight: 600;
            cursor: pointer;
          }

          .btn-approve {
            background: #dcfce7;
            color: #166534;
          }

          .btn-approve:hover {
            background: #bbf7d0;
          }

          .btn-reject {
            background: #fee2e2;
            color: #991b1b;
          }

          .btn-reject:hover {
            background: #fecaca;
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
            margin: 0 0 0.4rem;
            font-size: 0.95rem;
          }

          .mobile-meta {
            margin: 0.15rem 0;
            color: #64748b;
            font-size: 0.83rem;
          }

          .mobile-actions {
            margin-top: 0.55rem;
            display: flex;
            gap: 0.45rem;
          }

          @media (max-width: 900px) {
            .approval-table {
              display: none;
            }

            .mobile-list {
              display: block;
            }
          }
        `}
      </style>

      <div className="approval-card">
        <div className="approval-head">
          <h2>Pending Approvals</h2>
          <p>Review submitted resources and take moderation actions.</p>
        </div>

        <table className="approval-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Provider</th>
              <th>Category</th>
              <th>Submitted On</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {submittedResources.map((resource) => (
              <tr key={resource.id}>
                <td>{resource.title}</td>
                <td>{resource.provider}</td>
                <td>{resource.category}</td>
                <td>{resource.submittedOn}</td>
                <td>
                  <div className="action-group">
                    <button className="btn btn-approve" type="button">
                      Approve
                    </button>
                    <button className="btn btn-reject" type="button">
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mobile-list">
          {submittedResources.map((resource) => (
            <article className="mobile-item" key={resource.id}>
              <h4>{resource.title}</h4>
              <p className="mobile-meta">Provider: {resource.provider}</p>
              <p className="mobile-meta">Category: {resource.category}</p>
              <p className="mobile-meta">Submitted: {resource.submittedOn}</p>
              <div className="mobile-actions">
                <button className="btn btn-approve" type="button">
                  Approve
                </button>
                <button className="btn btn-reject" type="button">
                  Reject
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Approvals;
