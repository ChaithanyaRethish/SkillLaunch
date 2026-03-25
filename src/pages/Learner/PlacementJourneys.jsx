import React from "react";

const PlacementJourneys = () => {
  const placementExperiences = [
    {
      id: 1,
      company: "Google",
      role: "Software Engineering Intern",
      description:
        "Focused on backend API optimization and reduced average response time by improving query patterns and caching strategy.",
    },
    {
      id: 2,
      company: "Amazon",
      role: "SDE I",
      description:
        "Worked on scalable order processing pipelines and collaborated with cross-functional teams to improve reliability metrics.",
    },
    {
      id: 3,
      company: "Microsoft",
      role: "Product Engineering Intern",
      description:
        "Built internal dashboard features, improved accessibility support, and contributed to automated release workflows.",
    },
    {
      id: 4,
      company: "TCS",
      role: "Assistant System Engineer",
      description:
        "Developed reusable UI components and integrated service APIs for enterprise learning solutions used across teams.",
    },
  ];

  return (
    <section className="mx-auto max-w-6xl p-4 sm:p-6">
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Placement Journeys</h2>
        <p className="mt-2 text-sm text-slate-600">
          Explore mock placement experiences from learners placed across top companies.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {placementExperiences.map((item) => (
          <article
            key={item.id}
            className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-blue-600">Company</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">{item.company}</h3>
            </div>

            <p className="mt-3 text-sm font-medium text-slate-800">{item.role}</p>
            <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{item.description}</p>

            <button
              type="button"
              className="mt-5 inline-flex w-fit items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              Read More
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default PlacementJourneys;
