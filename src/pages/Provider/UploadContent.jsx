import React from "react";

const UploadContent = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="upload-content-page">
      <style>
        {`
          .upload-content-page {
            max-width: 760px;
            margin: 0 auto;
            padding: 1rem;
            color: #0f172a;
            font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          }

          .upload-form-card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            box-shadow: 0 8px 22px rgba(15, 23, 42, 0.06);
            padding: 1.2rem;
          }

          .upload-form-card h2 {
            margin: 0;
            font-size: 1.3rem;
          }

          .upload-subtext {
            margin: 0.4rem 0 1rem;
            color: #64748b;
            font-size: 0.92rem;
          }

          .form-group {
            margin-bottom: 0.95rem;
          }

          .form-label {
            display: inline-block;
            margin-bottom: 0.4rem;
            font-weight: 600;
            font-size: 0.9rem;
            color: #334155;
          }

          .form-input,
          .form-textarea,
          .form-file {
            width: 100%;
            box-sizing: border-box;
            border: 1px solid #cbd5e1;
            border-radius: 10px;
            background: #ffffff;
            color: #0f172a;
            font-size: 0.92rem;
            padding: 0.65rem 0.75rem;
            outline: none;
          }

          .form-textarea {
            resize: vertical;
            min-height: 110px;
          }

          .form-input:focus,
          .form-textarea:focus,
          .form-file:focus {
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
          }

          .submit-btn {
            border: none;
            background: #2563eb;
            color: #ffffff;
            font-weight: 600;
            font-size: 0.92rem;
            padding: 0.68rem 1rem;
            border-radius: 10px;
            cursor: pointer;
          }

          .submit-btn:hover {
            background: #1d4ed8;
          }
        `}
      </style>

      <div className="upload-form-card">
        <h2>Upload New Content</h2>
        <p className="upload-subtext">
          Add a title, description, and file to publish new learning material.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">
              Title
            </label>
            <input
              className="form-input"
              id="title"
              name="title"
              type="text"
              placeholder="Enter content title"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">
              Description
            </label>
            <textarea
              className="form-textarea"
              id="description"
              name="description"
              placeholder="Write a short description..."
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="file">
              File Upload
            </label>
            <input
              className="form-file"
              id="file"
              name="file"
              type="file"
              required
            />
          </div>

          <button className="submit-btn" type="submit">
            Submit Content
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadContent;
