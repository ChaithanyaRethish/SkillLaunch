import React, { useState } from 'react';
import FileUploader from './FileUploader';
import contentService from '../services/contentService';

const UploadForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('placement');
  const [tags, setTags] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory('placement');
    setTags('');
    setFile(null);
  };

  const handleSubmit = async (e, submitForApproval = false) => {
    e && e.preventDefault();
    setLoading(true);
    setMessage(null);

    const payload = {
      title,
      description,
      category,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      file: file ? { name: file.name, size: file.size, type: file.type } : null,
      submitForApproval,
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await contentService.uploadResource(payload);
      if (res && res.success) {
        setMessage({ type: 'success', text: `Saved as ${res.resource.status}` });
        resetForm();
      } else {
        setMessage({ type: 'error', text: 'Upload failed' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Upload error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-form-card">
      <h2>Upload New Content</h2>
      <p className="upload-subtext">Add a title, description, and file to publish new learning material.</p>

      <form onSubmit={(e) => handleSubmit(e, false)}>
        <div className="form-group">
          <label className="form-label" htmlFor="title">Title</label>
          <input className="form-input" id="title" name="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter content title" required />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="category">Content Type</label>
          <select className="form-input" id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="placement">Placement Journey</option>
            <option value="material">Study Material</option>
            <option value="question">Coding Question</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="description">Description</label>
          <textarea className="form-textarea" id="description" name="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Write a short description..." required />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="tags">Tags (comma separated)</label>
          <input className="form-input" id="tags" name="tags" type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="e.g. algorithms,graphs" />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="file">File Upload</label>
          <FileUploader onFileSelect={setFile} accepted=".pdf,.doc,.docx,.md,image/*" />
          {file && <div style={{marginTop:8}}><strong>Selected:</strong> {file.name}</div>}
        </div>

        <div style={{display: 'flex', gap: '0.6rem', marginTop: '0.6rem'}}>
          <button className="submit-btn" type="button" disabled={loading} onClick={(e) => handleSubmit(e, false)}>Save Draft</button>
          <button className="submit-btn" type="button" disabled={loading} onClick={(e) => handleSubmit(e, true)}>Submit for Approval</button>
        </div>
      </form>

      {message && (
        <div style={{marginTop: 12, color: message.type === 'success' ? 'green' : 'crimson'}}>{message.text}</div>
      )}
    </div>
  );
};

export default UploadForm;
