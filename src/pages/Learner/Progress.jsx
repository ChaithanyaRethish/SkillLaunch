import React from "react";

const Progress = () => {
  const progressData = [
    { subject: "DSA", completed: 72, modulesDone: 18, totalModules: 25 },
    { subject: "Aptitude", completed: 58, modulesDone: 14, totalModules: 24 },
    { subject: "CS Core", completed: 81, modulesDone: 13, totalModules: 16 },
  ];

  const averageCompletion = Math.round(
    progressData.reduce((sum, item) => sum + item.completed, 0) /
      progressData.length
  );

  return (
    <div className="learner-progress">
      <style>
        {`
          .learner-progress {
            max-width: 900px;
            margin: 0 auto;
            padding: 1rem;
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
            color: #0f172a;
          }

          .progress-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            box-shadow: 0 8px 22px rgba(15, 23, 42, 0.06);
          }

          .overview {
            padding: 1rem 1.15rem;
            margin-bottom: 1rem;
            background: linear-gradient(135deg, #f0f9ff, #ffffff);
          }

          .overview h2 {
            margin: 0;
            font-size: 1.35rem;
          }

          .overview p {
            margin: 0.45rem 0 0;
            color: #475569;
          }

          .subject-list {
            display: grid;
            gap: 0.85rem;
          }

          .subject-item {
            padding: 1rem 1.15rem;
          }

          .subject-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.55rem;
            gap: 0.75rem;
          }

          .subject-name {
            margin: 0;
            font-size: 1rem;
            font-weight: 600;
          }

          .subject-meta {
            margin: 0.2rem 0 0;
            color: #64748b;
            font-size: 0.84rem;
          }

          .subject-percent {
            font-weight: 700;
            color: #2563eb;
          }

          .progress-track {
            width: 100%;
            height: 10px;
            background: #e2e8f0;
            border-radius: 999px;
            overflow: hidden;
          }

          .progress-fill {
            height: 100%;
            border-radius: 999px;
            background: linear-gradient(90deg, #3b82f6, #2563eb);
            transition: width 0.3s ease;
          }
        `}
      </style>

      <section className="overview progress-card">
        <h2>Learner Progress</h2>
        <p>
          Keep going! Your average completion across subjects is{" "}
          <strong>{averageCompletion}%</strong>.
        </p>
      </section>

      <section className="subject-list">
        {progressData.map((item) => (
          <article className="subject-item progress-card" key={item.subject}>
            <div className="subject-head">
              <div>
                <p className="subject-name">{item.subject}</p>
                <p className="subject-meta">
                  {item.modulesDone}/{item.totalModules} modules completed
                </p>
              </div>
              <span className="subject-percent">{item.completed}%</span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={item.completed}
              aria-label={`${item.subject} completion`}
            >
              <div
                className="progress-fill"
                style={{ width: `${item.completed}%` }}
              />
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Progress;
