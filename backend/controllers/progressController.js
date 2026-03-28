const db = require('../config/db');
 
const updateProgress = async (req, res) => {
  try {
    const { content_id, status } = req.body;
    if (!content_id || !status) return res.status(400).json({ success: false, message: 'content_id and status required' });
    const validStatuses = ['Viewed', 'Downloaded', 'Completed'];
    if (!validStatuses.includes(status)) return res.status(400).json({ success: false, message: 'Invalid status' });
 
    const [existing] = await db.query(
      'SELECT * FROM progress WHERE user_id = ? AND content_id = ?',
      [req.user.user_id, content_id]
    );
    if (existing.length > 0) {
      await db.query(
        'UPDATE progress SET status = ?, accessed_at = CURRENT_TIMESTAMP WHERE user_id = ? AND content_id = ?',
        [status, req.user.user_id, content_id]
      );
    } else {
      await db.query(
        'INSERT INTO progress (user_id, content_id, status) VALUES (?, ?, ?)',
        [req.user.user_id, content_id, status]
      );
    }
    res.json({ success: true, message: 'Progress updated' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
 
const getMyProgress = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT p.*, c.title, c.type FROM progress p 
       JOIN content c ON p.content_id = c.content_id 
       WHERE p.user_id = ? ORDER BY p.accessed_at DESC`,
      [req.user.user_id]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
 
module.exports = { updateProgress, getMyProgress };