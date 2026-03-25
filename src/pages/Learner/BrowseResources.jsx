import React, { useMemo, useState } from "react";

const BrowseResources = () => {
  const resources = [
    {
      id: 1,
      title: "Top 75 Array Problems",
      category: "DSA",
      type: "Article",
      popularity: 980,
      createdAt: "2026-03-20",
    },
    {
      id: 2,
      title: "Graph Algorithms Crash Course",
      category: "DSA",
      type: "Video",
      popularity: 1240,
      createdAt: "2026-03-18",
    },
    {
      id: 3,
      title: "System Design Fundamentals",
      category: "System Design",
      type: "Course",
      popularity: 860,
      createdAt: "2026-03-22",
    },
    {
      id: 4,
      title: "Aptitude Quant Practice Set 1",
      category: "Aptitude",
      type: "Practice",
      popularity: 680,
      createdAt: "2026-03-15",
    },
    {
      id: 5,
      title: "Behavioral Interview Toolkit",
      category: "Interview Prep",
      type: "Article",
      popularity: 530,
      createdAt: "2026-03-24",
    },
    {
      id: 6,
      title: "OOP Revision Notes",
      category: "CS Core",
      type: "Notes",
      popularity: 740,
      createdAt: "2026-03-16",
    },
  ];

  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  const categoryOptions = ["All", ...new Set(resources.map((item) => item.category))];
  const typeOptions = ["All", ...new Set(resources.map((item) => item.type))];

  const filteredResources = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    const filtered = resources.filter((item) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        item.title.toLowerCase().includes(normalizedSearch) ||
        item.category.toLowerCase().includes(normalizedSearch) ||
        item.type.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;
      const matchesType = typeFilter === "All" || item.type === typeFilter;

      return matchesSearch && matchesCategory && matchesType;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "Popular") return b.popularity - a.popularity;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [resources, searchText, categoryFilter, typeFilter, sortBy]);

  return (
    <section className="mx-auto max-w-6xl p-4 sm:p-6">
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Browse Resources</h2>
        <p className="mt-1 text-sm text-slate-600">
          Search, filter, and sort curated content for your placement preparation.
        </p>
      </div>

      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <label className="block lg:col-span-2">
            <span className="mb-2 block text-sm font-medium text-slate-700">Search</span>
            <input
              type="text"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search by title, category, or type"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Filter by Category
            </span>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
            >
              {categoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-3 md:col-span-2 lg:col-span-1 lg:grid-cols-1">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Filter by Type</span>
              <select
                value={typeFilter}
                onChange={(event) => setTypeFilter(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
              >
                {typeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Sort</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
              >
                <option value="Newest">Newest</option>
                <option value="Popular">Popular</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {filteredResources.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          No resources found for the selected filters.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredResources.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-700">
                  {item.category}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                  {item.type}
                </span>
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Added on {new Date(item.createdAt).toLocaleDateString()}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default BrowseResources;
