import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function formatRoleLabel(role) {
  if (!role) return "Member";
  if (role === "provider") return "Content provider";
  return role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();
}

const AlumniContacts = () => {
  const { getProviders } = useAuth();
  const providers = getProviders();
  const [contactTarget, setContactTarget] = useState(null);
  const [messageDraft, setMessageDraft] = useState("");

  useEffect(() => {
    if (!contactTarget) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setContactTarget(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [contactTarget]);

  const openContactModal = (person) => {
    setContactTarget(person);
    setMessageDraft("");
  };

  const closeContactModal = () => {
    setContactTarget(null);
    setMessageDraft("");
  };

  const handleSendClick = () => {
    closeContactModal();
  };

  return (
    <section className="mx-auto max-w-6xl p-4 sm:p-6">
      <div className="mb-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 shadow-sm sm:p-7">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Alumni contacts
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Meet alumni who contribute learning content on SkillLaunch. Reach out for mentorship,
          referrals, or interview prep.
        </p>
      </div>

      {providers.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-600">
          No alumni available
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {providers.map((person) => (
            <article
              key={person.email}
              className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm ring-1 ring-slate-900/5 transition hover:border-slate-300 hover:shadow-md"
            >
              <div className="flex gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold text-white shadow-sm"
                  aria-hidden
                >
                  {initials(person.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold text-slate-900">{person.name}</h2>
                  <p className="mt-0.5 text-sm font-medium text-blue-600">
                    {formatRoleLabel(person.role)}
                  </p>
                </div>
              </div>

              <dl className="mt-5 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${person.email}`}
                      className="break-all font-medium text-slate-800 underline decoration-slate-300 underline-offset-2 transition hover:text-blue-600 hover:decoration-blue-400"
                    >
                      {person.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-slate-100 pt-5 sm:mt-auto">
                <button
                  type="button"
                  onClick={() => openContactModal(person)}
                  className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  Contact
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {contactTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
          role="presentation"
          onClick={closeContactModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              id="contact-modal-title"
              className="text-lg font-semibold text-slate-900"
            >
              Message {contactTarget.name}
            </h3>
            <p className="mt-1 text-xs text-slate-500">{contactTarget.email}</p>

            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Your message
              </span>
              <textarea
                value={messageDraft}
                onChange={(e) => setMessageDraft(e.target.value)}
                rows={5}
                placeholder="Write your message…"
                className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-blue-500 placeholder:text-slate-400 focus:ring-2"
              />
            </label>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={closeContactModal}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSendClick}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AlumniContacts;
