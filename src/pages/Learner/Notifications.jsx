import React from "react";

const Notifications = () => {
  const notifications = [
    {
      id: 1,
      message: "Your DSA mock test starts at 7:00 PM today.",
      timestamp: "Mar 24, 2026 - 10:15 AM",
      isRead: false,
    },
    {
      id: 2,
      message: "A new system design notes pack is now available.",
      timestamp: "Mar 23, 2026 - 6:40 PM",
      isRead: true,
    },
    {
      id: 3,
      message: "Complete your profile to receive role-based recommendations.",
      timestamp: "Mar 22, 2026 - 9:05 AM",
      isRead: false,
    },
    {
      id: 4,
      message: "Weekly progress digest is ready to view.",
      timestamp: "Mar 21, 2026 - 8:30 PM",
      isRead: true,
    },
  ];

  return (
    <section className="mx-auto max-w-4xl p-4">
      <div className="mb-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Notifications</h2>
        <p className="mt-1 text-sm text-slate-600">
          Stay updated with learner alerts, activity updates, and reminders.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {notifications.map((item) => (
          <article
            key={item.id}
            className={`border-b border-slate-100 p-4 last:border-b-0 ${
              item.isRead ? "bg-white" : "bg-blue-50/60"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="text-sm text-slate-700">{item.message}</p>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  item.isRead
                    ? "bg-slate-100 text-slate-600"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {item.isRead ? "Read" : "Unread"}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500">{item.timestamp}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Notifications;
