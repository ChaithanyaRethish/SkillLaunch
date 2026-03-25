import React, { useMemo, useState } from "react";

const CodingQuestions = () => {
  const questions = [
    {
      id: 1,
      title: "Two Sum",
      difficulty: "Easy",
      category: "DSA",
      tags: ["Arrays", "Hash Map"],
    },
    {
      id: 2,
      title: "Merge Intervals",
      difficulty: "Medium",
      category: "DSA",
      tags: ["Arrays", "Sorting"],
    },
    {
      id: 3,
      title: "LRU Cache",
      difficulty: "Hard",
      category: "System Design",
      tags: ["Design", "Hash Map"],
    },
    {
      id: 4,
      title: "Maximum Subarray",
      difficulty: "Easy",
      category: "DSA",
      tags: ["Arrays", "Dynamic Programming"],
    },
    {
      id: 5,
      title: "Course Schedule",
      difficulty: "Medium",
      category: "Graph",
      tags: ["Graph", "Topological Sort"],
    },
    {
      id: 6,
      title: "Serialize and Deserialize Binary Tree",
      difficulty: "Hard",
      category: "Tree",
      tags: ["Tree", "DFS", "BFS"],
    },
  ];

  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const difficultyOptions = ["All", "Easy", "Medium", "Hard"];
  const categoryOptions = [
    "All",
    ...new Set(questions.map((question) => question.category)),
  ];

  const filteredQuestions = useMemo(() => {
    return questions.filter((question) => {
      const matchesDifficulty =
        difficultyFilter === "All" || question.difficulty === difficultyFilter;
      const matchesCategory =
        categoryFilter === "All" || question.category === categoryFilter;

      return matchesDifficulty && matchesCategory;
    });
  }, [questions, difficultyFilter, categoryFilter]);

  const difficultyBadgeStyles = {
    Easy: "bg-emerald-100 text-emerald-700",
    Medium: "bg-amber-100 text-amber-700",
    Hard: "bg-rose-100 text-rose-700",
  };

  return (
    <section className="mx-auto max-w-6xl p-4 sm:p-6">
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Coding Questions</h2>
        <p className="mt-1 text-sm text-slate-600">
          Filter by difficulty and category, then pick questions to practice.
        </p>
      </div>

      <div className="mb-5 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            Filter by Difficulty
          </span>
          <select
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
            value={difficultyFilter}
            onChange={(event) => setDifficultyFilter(event.target.value)}
          >
            {difficultyOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            Filter by Category
          </span>
          <select
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            {categoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          No questions found for the selected filters.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredQuestions.map((question) => (
            <article
              key={question.id}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-slate-900">{question.title}</h3>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${difficultyBadgeStyles[question.difficulty]}`}
                >
                  {question.difficulty}
                </span>
              </div>

              <p className="mt-2 text-xs font-medium uppercase tracking-wide text-blue-600">
                {question.category}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {question.tags.map((tag) => (
                  <span
                    key={`${question.id}-${tag}`}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="mt-5 inline-flex w-fit items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                Solve
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default CodingQuestions;
