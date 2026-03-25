import React, { useState } from "react";

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [feedbackList, setFeedbackList] = useState([
    {
      id: 1,
      rating: 4,
      comment: "Great learning flow. Mock interview practice helped me a lot.",
      createdAt: "Mar 24, 2026 - 10:30 AM",
    },
    {
      id: 2,
      rating: 5,
      comment: "Coding questions are well curated and the UI is easy to use.",
      createdAt: "Mar 23, 2026 - 7:20 PM",
    },
  ]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (rating === 0 || !comment.trim()) return;

    const newFeedback = {
      id: Date.now(),
      rating,
      comment: comment.trim(),
      createdAt: new Date().toLocaleString(),
    };

    setFeedbackList((prev) => [newFeedback, ...prev]);
    setRating(0);
    setComment("");
  };

  return (
    <section className="mx-auto max-w-4xl p-4 sm:p-6">
      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Feedback</h2>
        <p className="mt-1 text-sm text-slate-600">
          Share your experience to help improve learner content and features.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mb-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <h3 className="text-lg font-semibold text-slate-900">Submit Feedback</h3>

        <div className="mt-4">
          <p className="text-sm font-medium text-slate-700">Star Rating</p>
          <div className="mt-2 flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`text-2xl transition ${
                  star <= rating ? "text-amber-400" : "text-slate-300 hover:text-amber-300"
                }`}
                aria-label={`Rate ${star} star`}
              >
                ★
              </button>
            ))}
            <span className="ml-2 text-sm text-slate-600">
              {rating > 0 ? `${rating}/5` : "Select rating"}
            </span>
          </div>
        </div>

        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Comment</span>
          <textarea
            rows={4}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Write your feedback..."
            className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
          />
        </label>

        <button
          type="submit"
          className="mt-4 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          Submit
        </button>
      </form>

      <div className="space-y-3">
        {feedbackList.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-900">
                {"★".repeat(item.rating)}
                <span className="ml-1 text-slate-400">{"★".repeat(5 - item.rating)}</span>
              </p>
              <span className="text-xs text-slate-500">{item.createdAt}</span>
            </div>
            <p className="mt-2 text-sm text-slate-700">{item.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Feedback;
