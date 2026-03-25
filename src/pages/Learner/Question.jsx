import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const STORAGE_KEY = "skilllaunch_community_questions";

function normalizeEmail(value) {
  return (value || "").trim().toLowerCase();
}

function normalizeQuestions(list) {
  if (!Array.isArray(list)) return [];
  return list.map((q) => ({
    ...q,
    answers: (q.answers || []).map((a, index) => {
      const id =
        a.id ||
        `legacy-${q.id}-${index}-${a.answeredAt || index}`;
      const likedByEmails = Array.isArray(a.likedByEmails)
        ? a.likedByEmails.map((e) => normalizeEmail(e)).filter(Boolean)
        : [];
      let likesCount =
        typeof a.likesCount === "number" && a.likesCount >= 0 ? a.likesCount : 0;
      if (likedByEmails.length > likesCount) likesCount = likedByEmails.length;
      return { ...a, id, likesCount, likedByEmails };
    }),
  }));
}

function loadQuestions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return normalizeQuestions(parsed);
  } catch {
    return [];
  }
}

function saveQuestions(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function formatAbsolute(iso) {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return String(iso);
  }
}

/** Relative label e.g. "2 mins ago"; use `now` for tests or live updates. */
function formatTimeAgo(iso, now = Date.now()) {
  try {
    const date = new Date(iso);
    const t = date.getTime();
    if (Number.isNaN(t)) return String(iso);
    const diffMs = now - t;
    if (diffMs < 0) return formatAbsolute(iso);

    const sec = Math.floor(diffMs / 1000);
    if (sec < 45) return "just now";

    const min = Math.floor(sec / 60);
    if (min < 60) return min === 1 ? "1 min ago" : `${min} mins ago`;

    const hr = Math.floor(min / 60);
    if (hr < 24) return hr === 1 ? "1 hour ago" : `${hr} hours ago`;

    const day = Math.floor(hr / 24);
    if (day < 7) return day === 1 ? "1 day ago" : `${day} days ago`;

    const week = Math.floor(day / 7);
    if (week < 5) return week === 1 ? "1 week ago" : `${week} weeks ago`;

    const month = Math.floor(day / 30);
    if (month < 12) return month === 1 ? "1 month ago" : `${month} months ago`;

    const year = Math.floor(day / 365);
    return year === 1 ? "1 year ago" : `${year} years ago`;
  } catch {
    return String(iso);
  }
}

const Question = () => {
  const { user, email, role } = useAuth();
  const [questions, setQuestions] = useState(loadQuestions);
  const [askText, setAskText] = useState("");
  const [answerDrafts, setAnswerDrafts] = useState({});
  const [, bumpRelativeTimes] = useState(0);

  useEffect(() => {
    const id = setInterval(() => bumpRelativeTimes((n) => n + 1), 30000);
    return () => clearInterval(id);
  }, []);

  const isLearner = role === "learner";
  const isProvider = role === "provider";

  useEffect(() => {
    saveQuestions(questions);
  }, [questions]);

  const setAnswerDraft = useCallback((questionId, value) => {
    setAnswerDrafts((prev) => ({ ...prev, [questionId]: value }));
  }, []);

  const handleAsk = (event) => {
    event.preventDefault();
    const trimmed = askText.trim();
    if (!trimmed || !email) return;

    const entry = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `q-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      text: trimmed,
      askedByEmail: email,
      askedAt: new Date().toISOString(),
      answers: [],
    };

    setQuestions((prev) => [entry, ...prev]);
    setAskText("");
  };

  const handleSubmitAnswer = (questionId) => {
    const text = (answerDrafts[questionId] || "").trim();
    if (!text || !email) return;

    const answer = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `a-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      text,
      answeredByEmail: email,
      answeredAt: new Date().toISOString(),
      likesCount: 0,
      likedByEmails: [],
    };

    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId ? { ...q, answers: [...(q.answers || []), answer] } : q
      )
    );
    setAnswerDraft(questionId, "");
  };

  const handleDeleteQuestion = (questionId) => {
    if (!isLearner || !email) return;
    const target = questions.find((q) => q.id === questionId);
    if (
      !target ||
      normalizeEmail(target.askedByEmail) !== normalizeEmail(email)
    ) {
      return;
    }
    if (
      !window.confirm(
        "Delete this question and all of its answers? This cannot be undone."
      )
    ) {
      return;
    }
    setQuestions((prev) => prev.filter((q) => q.id !== questionId));
    setAnswerDrafts((prev) => {
      if (!(questionId in prev)) return prev;
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleToggleAnswerLike = (questionId, answerId) => {
    const who = normalizeEmail(email);
    if (!who) return;

    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== questionId) return q;
        return {
          ...q,
          answers: (q.answers || []).map((a) => {
            if (a.id !== answerId) return a;
            const likedSet = new Set(
              (a.likedByEmails || []).map((e) => normalizeEmail(e))
            );
            if (likedSet.has(who)) {
              likedSet.delete(who);
              return {
                ...a,
                likesCount: Math.max(0, (a.likesCount || 0) - 1),
                likedByEmails: [...likedSet],
              };
            }
            likedSet.add(who);
            return {
              ...a,
              likesCount: (a.likesCount || 0) + 1,
              likedByEmails: [...likedSet],
            };
          }),
        };
      })
    );
  };

  const backHref = isProvider ? "/provider/dashboard" : "/browse";
  const backLabel = isProvider ? "Back to provider dashboard" : "Back to browse";

  return (
    <section className="mx-auto max-w-3xl p-4 sm:p-6">
      <div className="mb-6">
        <Link
          to={backHref}
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          ← {backLabel}
        </Link>
      </div>

      <header className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Community questions</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Learners post questions; providers reply. Everything is stored locally in your browser.
        </p>
        {!user && (
          <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-800">
              Sign in
            </Link>{" "}
            as a learner to ask, or as a provider to answer.
          </p>
        )}
      </header>

      {isLearner && (
        <form
          onSubmit={handleAsk}
          className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-slate-900">Ask a question</h2>
          <p className="mt-1 text-sm text-slate-600">
            Your email ({email || "—"}) and time will be saved with the question.
          </p>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Your question
            </span>
            <textarea
              value={askText}
              onChange={(e) => setAskText(e.target.value)}
              rows={4}
              placeholder="What would you like help with?"
              disabled={!email}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-blue-500 placeholder:text-slate-400 focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100"
            />
          </label>
          <button
            type="submit"
            disabled={!email || !askText.trim()}
            className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save question
          </button>
        </form>
      )}

      {isProvider && (
        <div className="mb-8 rounded-2xl border border-blue-100 bg-blue-50/80 p-5">
          <p className="text-sm text-slate-700">
            You are signed in as a <span className="font-semibold">provider</span>. Use the
            answer fields on each card below—learners cannot see this input.
          </p>
        </div>
      )}

      <div className="space-y-6">
        <h2 className="text-lg font-semibold text-slate-900">All questions</h2>

        {questions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
            No questions yet. {isLearner ? "Be the first to ask one above." : "Check back later."}
          </div>
        ) : (
          questions.map((q) => (
            <article
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="min-w-0 flex-1 text-base leading-relaxed text-slate-900">
                  {q.text}
                </p>
                {isLearner &&
                  email &&
                  normalizeEmail(q.askedByEmail) === normalizeEmail(email) && (
                    <button
                      type="button"
                      onClick={() => handleDeleteQuestion(q.id)}
                      className="shrink-0 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                    >
                      Delete
                    </button>
                  )}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Asked by <span className="font-medium text-slate-700">{q.askedByEmail}</span>
                <span className="mx-1.5 text-slate-300">·</span>
                <time dateTime={q.askedAt} title={formatAbsolute(q.askedAt)}>
                  {formatTimeAgo(q.askedAt)}
                </time>
              </p>

              {isProvider && (
                <div className="mt-5 border-t border-slate-100 pt-5">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Your answer
                    </span>
                    <textarea
                      value={answerDrafts[q.id] || ""}
                      onChange={(e) => setAnswerDraft(q.id, e.target.value)}
                      rows={3}
                      placeholder="Write a helpful answer…"
                      disabled={!email}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-blue-500 placeholder:text-slate-400 focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-100"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => handleSubmitAnswer(q.id)}
                    disabled={!email || !(answerDrafts[q.id] || "").trim()}
                    className="mt-3 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Submit answer
                  </button>
                </div>
              )}

              <div className="mt-5 border-t border-slate-100 pt-5">
                <h3 className="text-sm font-semibold text-slate-800">
                  Answers ({(q.answers || []).length})
                </h3>
                {(q.answers || []).length === 0 ? (
                  <p className="mt-2 text-sm text-slate-500">No answers yet.</p>
                ) : (
                  <ul className="mt-3 space-y-3">
                    {(q.answers || []).map((a, index) => {
                      const likedBy = (a.likedByEmails || []).map((e) =>
                        normalizeEmail(e)
                      );
                      const userLiked = email && likedBy.includes(normalizeEmail(email));
                      const count =
                        typeof a.likesCount === "number" ? a.likesCount : likedBy.length;

                      return (
                        <li
                          key={a.id || `${q.id}-a-${index}`}
                          className="rounded-xl border border-slate-100 bg-slate-50/80 p-4"
                        >
                          <p className="text-sm leading-relaxed text-slate-800">{a.text}</p>
                          <p className="mt-2 text-xs text-slate-500">
                            <span className="font-medium text-slate-600">
                              {a.answeredByEmail}
                            </span>
                            <span className="mx-1.5 text-slate-300">·</span>
                            <time dateTime={a.answeredAt} title={formatAbsolute(a.answeredAt)}>
                              {formatTimeAgo(a.answeredAt)}
                            </time>
                          </p>
                          <div className="mt-3 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleAnswerLike(q.id, a.id)}
                              disabled={!email}
                              aria-pressed={userLiked}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                                userLiked
                                  ? "border-rose-200 bg-rose-50 text-rose-700"
                                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                              }`}
                            >
                              <span aria-hidden>{userLiked ? "♥" : "♡"}</span>
                              Like
                              <span className="tabular-nums text-slate-500">({count})</span>
                            </button>
                            {!email && (
                              <span className="text-xs text-slate-400">Sign in to like</span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
};

export default Question;
