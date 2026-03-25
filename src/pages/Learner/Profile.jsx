import React from "react";

const Profile = () => {
  const storedUser =
    JSON.parse(localStorage.getItem("skilllaunch_current_user")) ||
    JSON.parse(localStorage.getItem("user")) || {
      name: "Guest User",
      email: "guest@example.com",
      role: "learner",
    };

  return (
    <section className="flex min-h-[70vh] items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">User Profile</h2>
            <p className="mt-1 text-sm text-slate-600">
              View your account details and learner role information.
            </p>
          </div>
          <button
            type="button"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            Edit
          </button>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Name</p>
            <p className="mt-1 text-base font-semibold text-slate-900">
              {storedUser.name || "N/A"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Email</p>
            <p className="mt-1 text-base font-semibold text-slate-900">
              {storedUser.email || "N/A"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Role</p>
            <p className="mt-1 text-base font-semibold capitalize text-slate-900">
              {storedUser.role || "learner"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
