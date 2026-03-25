import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinkClass = ({ isActive }) =>
  [
    "text-sm font-medium transition-colors",
    isActive ? "text-blue-600" : "text-slate-600 hover:text-slate-900",
  ].join(" ");

const Home = () => {
  const navigate = useNavigate();
  const { email } = useAuth();

  const [modalFeature, setModalFeature] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const closeTimerRef = useRef(null);

  const [resourcesModalOpen, setResourcesModalOpen] = useState(false);
  const [resourcesModalVisible, setResourcesModalVisible] = useState(false);
  const resourcesCloseTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (resourcesCloseTimerRef.current)
        clearTimeout(resourcesCloseTimerRef.current);
    };
  }, []);

  const openFeatureModal = (feature) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setModalFeature(feature);
    setModalVisible(false);
    requestAnimationFrame(() => setModalVisible(true));
  };

  const closeModal = () => {
    setModalVisible(false);
    closeTimerRef.current = window.setTimeout(() => setModalFeature(null), 180);
  };

  const openResourcesModal = () => {
    if (resourcesCloseTimerRef.current) {
      clearTimeout(resourcesCloseTimerRef.current);
      resourcesCloseTimerRef.current = null;
    }
    setResourcesModalOpen(true);
    setResourcesModalVisible(false);
    requestAnimationFrame(() => setResourcesModalVisible(true));
  };

  const closeResourcesModal = () => {
    setResourcesModalVisible(false);
    resourcesCloseTimerRef.current = window.setTimeout(
      () => setResourcesModalOpen(false),
      180
    );
  };

  const handleExploreResources = () => {
    if (email) {
      navigate("/resources");
      return;
    }
    // Logged out: show preview modal.
    openResourcesModal();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50/80 font-sans text-slate-900 antialiased">
      <header className="sticky top-0 z-50 border-b border-white/20 bg-white/70 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-slate-900 transition hover:text-blue-600"
          >
            SkillLaunch
          </Link>
          <nav className="flex flex-wrap items-center justify-end gap-6 sm:gap-8">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/browse" className={navLinkClass}>
              Resources
            </NavLink>
            <NavLink to="/login" className={navLinkClass}>
              Login
            </NavLink>
            <NavLink
              to="/register"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              Register
            </NavLink>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24 md:py-28">
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          Launch Your Career with SkillLaunch
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600 sm:text-xl">
          Access resources, coding questions, and real placement journeys
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-4">
          <Link
            to="/register"
            className="inline-flex w-full min-w-[200px] items-center justify-center rounded-xl bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:w-auto"
          >
            Get Started
          </Link>
          <button
            type="button"
            onClick={handleExploreResources}
            className="inline-flex w-full min-w-[200px] items-center justify-center rounded-xl border-2 border-slate-200 bg-white/80 px-8 py-3.5 text-base font-semibold text-slate-800 shadow-sm backdrop-blur-sm transition hover:border-slate-300 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:w-auto"
          >
            Explore Resources
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="grid gap-5 lg:grid-cols-3">
          <button
            type="button"
            onClick={() =>
              openFeatureModal({
                title: "Placement Journeys",
                description:
                  "Structured paths that help you go from preparation to real interview performance.",
                example:
                  "A guided journey with milestones, mock interviews, and targeted practice sessions.",
              })
            }
            className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/70 p-6 text-left shadow-sm backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:scale-[1.01] hover:border-slate-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 transition group-hover:bg-blue-600/15">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M10 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 6a3 3 0 0 1 6 0v3H9V6Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h2 className="text-lg font-semibold text-slate-900">Placement Journeys</h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              Structured paths that help you go from preparation to real interview performance.
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              openFeatureModal({
                title: "Study Materials",
                description:
                  "Curated articles, courses, notes, and practice sets—organized by topic and difficulty.",
                example:
                  "Read condensed notes, follow short video lessons, and practice with topic-wise questions.",
              })
            }
            className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/70 p-6 text-left shadow-sm backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:scale-[1.01] hover:border-slate-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-700 transition group-hover:bg-indigo-600/15">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5V4.5A2.5 2.5 0 0 1 6.5 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h2 className="text-lg font-semibold text-slate-900">Study Materials</h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              Curated articles, courses, notes, and practice sets—organized by topic and difficulty.
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              openFeatureModal({
                title: "Coding Questions",
                description:
                  "Learn by practicing: filter questions by topic and difficulty, then solve step by step.",
                example:
                  "Solve curated DSA problems and track progress as you move from easy to hard topics.",
              })
            }
            className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/70 p-6 text-left shadow-sm backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:scale-[1.01] hover:border-slate-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-700 transition group-hover:bg-emerald-600/15">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M9 18 3 12l6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 20 14 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h2 className="text-lg font-semibold text-slate-900">Coding Questions</h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              Learn by practicing: filter questions by topic and difficulty, then solve step by step.
            </p>
          </button>
        </div>
      </section>

      {modalFeature && (
        <div
          className={[
            "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]",
            "transition-opacity duration-200 ease-out",
            modalVisible ? "opacity-100" : "opacity-0",
          ].join(" ")}
          role="presentation"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="feature-modal-title"
            className={[
              "w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl transition-all duration-200 ease-out will-change-transform",
              modalVisible
                ? "translate-y-0 scale-100 opacity-100 pointer-events-auto"
                : "translate-y-2 scale-95 opacity-0 pointer-events-none",
            ].join(" ")}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3
                  id="feature-modal-title"
                  className="text-xl font-semibold text-slate-900"
                >
                  {modalFeature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {modalFeature.description}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                aria-label="Close"
              >
                Close
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Example
              </p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {modalFeature.example}
              </p>
            </div>
          </div>
        </div>
      )}

      {resourcesModalOpen && (
        <div
          className={[
            "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px] transition-opacity duration-200 ease-out",
            resourcesModalVisible ? "opacity-100" : "opacity-0",
          ].join(" ")}
          role="presentation"
          onClick={closeResourcesModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resources-modal-title"
            onClick={(e) => e.stopPropagation()}
            className={[
              "w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl transition-all duration-200 ease-out",
              resourcesModalVisible
                ? "translate-y-0 scale-100 opacity-100 pointer-events-auto"
                : "translate-y-2 scale-95 opacity-0 pointer-events-none",
            ].join(" ")}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3
                  id="resources-modal-title"
                  className="text-xl font-semibold text-slate-900"
                >
                  Explore SkillLaunch Resources
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Login to access full resources
                </p>
              </div>
              <button
                type="button"
                onClick={closeResourcesModal}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                aria-label="Close"
              >
                Close
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "DSA Notes PDF",
                  desc: "Curated notes covering core DSA topics.",
                },
                {
                  title: "Aptitude Questions",
                  desc: "Practice sets with explanations and patterns.",
                },
                {
                  title: "Interview Experience",
                  desc: "Sample stories and guidance from real prep.",
                },
              ].map((r) => (
                <div
                  key={r.title}
                  className="group rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {r.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {r.desc}
                  </p>
                  <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
                    <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 opacity-70" />
                  </div>
                  <button
                    type="button"
                    disabled
                    title="Login required to view"
                    className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500 shadow-sm transition group-hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-80"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col justify-end gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  closeResourcesModal();
                  navigate("/login");
                }}
                className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:w-auto"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  closeResourcesModal();
                  navigate("/register");
                }}
                className="inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 sm:w-auto"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
