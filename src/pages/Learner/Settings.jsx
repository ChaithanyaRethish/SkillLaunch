import React, { useState } from "react";

const Settings = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [toggles, setToggles] = useState([
    { id: "email-notifications", label: "Email notifications", enabled: true },
    { id: "weekly-digest", label: "Weekly progress digest", enabled: true },
    { id: "interview-reminders", label: "Interview reminders", enabled: false },
  ]);

  const handlePasswordSubmit = (event) => {
    event.preventDefault();
    setOldPassword("");
    setNewPassword("");
  };

  const handleToggle = (id) => {
    setToggles((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const handleLogout = () => {
    // UI-only action
  };

  return (
    <section className="mx-auto max-w-4xl p-4 sm:p-6">
      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Settings</h2>
        <p className="mt-1 text-sm text-slate-600">
          Manage account security, preferences, and session actions.
        </p>
      </div>

      <form
        onSubmit={handlePasswordSubmit}
        className="mb-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <h3 className="text-lg font-semibold text-slate-900">Change Password</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Old Password</span>
            <input
              type="password"
              value={oldPassword}
              onChange={(event) => setOldPassword(event.target.value)}
              placeholder="Enter old password"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">New Password</span>
            <input
              type="password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              placeholder="Enter new password"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
            />
          </label>
        </div>
        <button
          type="submit"
          className="mt-4 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          Update Password
        </button>
      </form>

      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Preferences</h3>
        <div className="mt-4 space-y-3">
          {toggles.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
            >
              <span className="text-sm text-slate-700">{item.label}</span>
              <button
                type="button"
                onClick={() => handleToggle(item.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                  item.enabled ? "bg-blue-600" : "bg-slate-300"
                }`}
                aria-label={`Toggle ${item.label}`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${
                    item.enabled ? "translate-x-5" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Session</h3>
        <p className="mt-1 text-sm text-slate-600">
          Log out from this device when needed.
        </p>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-4 inline-flex items-center rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
        >
          Logout
        </button>
      </div>
    </section>
  );
};

export default Settings;
