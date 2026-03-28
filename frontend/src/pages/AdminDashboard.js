import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import Chatbot from '../components/Chatbot';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('content');
  const [content, setContent] = useState([]);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [announcement, setAnnouncement] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [c, u, r, n] = await Promise.all([
        API.get('/content/all'),
        API.get('/users'),
        API.get('/reports'),
        API.get('/notifications'),
      ]);
      setContent(c.data.data);
      setUsers(u.data.data);
      setReports(r.data.data);
      setNotifications(n.data.data);
    } catch (err) { console.error(err); }
  };

  const reviewContent = async (id, status) => {
    try {
      await API.put(`/content/${id}/review`, { status });
      setMessage(`Content ${status}`);
      fetchAll();
    } catch (err) { setMessage('Error updating content'); }
  };

  const toggleUser = async (id) => {
    try {
      await API.put(`/users/${id}/toggle`);
      fetchAll();
    } catch (err) { setMessage('Error updating user'); }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await API.delete(`/users/${id}`);
      fetchAll();
    } catch (err) { setMessage('Error deleting user'); }
  };

  const sendAnnouncement = async () => {
    if (!announcement.trim()) return;
    try {
      await API.post('/notifications/announce', { message: announcement });
      setAnnouncement('');
      setMessage('Announcement sent!');
    } catch (err) { setMessage('Error sending announcement'); }
  };

  const handleLogout = () => { logout(); navigate('/login'); };

  const statusColor = (s) => s === 'Approved' ? '#1a7f4b' : s === 'Rejected' ? '#c0392b' : '#e07b39';

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <h2 style={styles.sidebarLogo}>SkillLaunch</h2>
          <p style={styles.sidebarRole}>Admin Panel</p>
        </div>
        <nav>
          {['content', 'users', 'reports', 'notifications'].map(t => (
            <button key={t} style={{ ...styles.navBtn, ...(tab === t ? styles.navBtnActive : {}) }}
              onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </nav>
        <div style={styles.sidebarFooter}>
          <p style={styles.userName}>{user?.name}</p>
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div style={styles.main}>
        {message && <div style={styles.toast}>{message}<button onClick={() => setMessage('')} style={styles.toastClose}>×</button></div>}

        {/* CONTENT TAB */}
        {tab === 'content' && (
          <div>
            <h2 style={styles.pageTitle}>Content Management</h2>
            <div style={styles.statsRow}>
              {['Pending', 'Approved', 'Rejected'].map(s => (
                <div key={s} style={styles.statCard}>
                  <div style={{ ...styles.statNum, color: statusColor(s) }}>
                    {content.filter(c => c.approval_status === s).length}
                  </div>
                  <div style={styles.statLabel}>{s}</div>
                </div>
              ))}
            </div>
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.thead}>
                    <th style={styles.th}>Title</th>
                    <th style={styles.th}>Type</th>
                    <th style={styles.th}>Uploaded By</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {content.map(c => (
                    <tr key={c.content_id} style={styles.tr}>
                      <td style={styles.td}>{c.title}</td>
                      <td style={styles.td}><span style={styles.badge}>{c.type}</span></td>
                      <td style={styles.td}>{c.uploader_name}</td>
                      <td style={styles.td}><span style={{ ...styles.statusBadge, color: statusColor(c.approval_status) }}>{c.approval_status}</span></td>
                      <td style={styles.td}>
                        {c.approval_status === 'Pending' && (
                          <>
                            <button style={styles.approveBtn} onClick={() => reviewContent(c.content_id, 'Approved')}>Approve</button>
                            <button style={styles.rejectBtn} onClick={() => reviewContent(c.content_id, 'Rejected')}>Reject</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {tab === 'users' && (
          <div>
            <h2 style={styles.pageTitle}>User Management</h2>
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.thead}>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Email</th>
                    <th style={styles.th}>Role</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.user_id} style={styles.tr}>
                      <td style={styles.td}>{u.name}</td>
                      <td style={styles.td}>{u.email}</td>
                      <td style={styles.td}><span style={styles.badge}>{u.role}</span></td>
                      <td style={styles.td}><span style={{ color: u.status ? '#1a7f4b' : '#c0392b', fontWeight: '600' }}>{u.status ? 'Active' : 'Blocked'}</span></td>
                      <td style={styles.td}>
                        <button style={u.status ? styles.rejectBtn : styles.approveBtn} onClick={() => toggleUser(u.user_id)}>
                          {u.status ? 'Block' : 'Unblock'}
                        </button>
                        <button style={styles.deleteBtn} onClick={() => deleteUser(u.user_id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* REPORTS TAB */}
        {tab === 'reports' && reports && (
          <div>
            <h2 style={styles.pageTitle}>Reports & Analytics</h2>
            <div style={styles.statsRow}>
              {reports.userStats.map(s => (
                <div key={s.role} style={styles.statCard}>
                  <div style={styles.statNum}>{s.count}</div>
                  <div style={styles.statLabel}>{s.role}s</div>
                </div>
              ))}
            </div>
            <h3 style={styles.sectionTitle}>Content Status</h3>
            <div style={styles.statsRow}>
              {reports.contentStats.map(s => (
                <div key={s.approval_status} style={styles.statCard}>
                  <div style={{ ...styles.statNum, color: statusColor(s.approval_status) }}>{s.count}</div>
                  <div style={styles.statLabel}>{s.approval_status}</div>
                </div>
              ))}
            </div>
            <h3 style={styles.sectionTitle}>Recent Content</h3>
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.thead}>
                    <th style={styles.th}>Title</th>
                    <th style={styles.th}>Type</th>
                    <th style={styles.th}>Uploader</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.recentContent.map((c, i) => (
                    <tr key={i} style={styles.tr}>
                      <td style={styles.td}>{c.title}</td>
                      <td style={styles.td}>{c.type}</td>
                      <td style={styles.td}>{c.uploader}</td>
                      <td style={styles.td}><span style={{ color: statusColor(c.approval_status) }}>{c.approval_status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* NOTIFICATIONS TAB */}
        {tab === 'notifications' && (
          <div>
            <h2 style={styles.pageTitle}>Notifications & Announcements</h2>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Send Announcement</h3>
              <textarea style={styles.textarea} rows={3} placeholder="Type your announcement..."
                value={announcement} onChange={e => setAnnouncement(e.target.value)} />
              <button style={styles.primaryBtn} onClick={sendAnnouncement}>Send to All Users</button>
            </div>
            <h3 style={styles.sectionTitle}>My Notifications</h3>
            {notifications.length === 0 && <p style={styles.empty}>No notifications</p>}
            {notifications.map(n => (
              <div key={n.notification_id} style={{ ...styles.notif, opacity: n.is_read ? 0.6 : 1 }}>
                <p style={styles.notifMsg}>{n.message}</p>
                <p style={styles.notifTime}>{new Date(n.created_at).toLocaleString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <Chatbot />
    </div>
  );
}

const styles = {
  container: { display: 'flex', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif', background: '#f0f4f8' },
  sidebar: { width: '220px', background: '#1e3a5f', display: 'flex', flexDirection: 'column', position: 'fixed', height: '100vh' },
  sidebarHeader: { padding: '24px 16px', borderBottom: '1px solid rgba(255,255,255,0.1)' },
  sidebarLogo: { color: '#fff', margin: 0, fontSize: '20px' },
  sidebarRole: { color: '#0d7377', margin: '4px 0 0', fontSize: '12px' },
  navBtn: { display: 'block', width: '100%', padding: '12px 16px', background: 'transparent', border: 'none', color: '#a0b4c8', textAlign: 'left', cursor: 'pointer', fontSize: '14px', textTransform: 'capitalize' },
  navBtnActive: { background: 'rgba(13,115,119,0.3)', color: '#fff', borderLeft: '3px solid #0d7377' },
  sidebarFooter: { marginTop: 'auto', padding: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' },
  userName: { color: '#a0b4c8', fontSize: '13px', margin: '0 0 8px' },
  logoutBtn: { width: '100%', padding: '8px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' },
  main: { marginLeft: '220px', padding: '32px', flex: 1 },
  pageTitle: { color: '#1e3a5f', marginBottom: '24px', fontSize: '24px' },
  sectionTitle: { color: '#1e3a5f', fontSize: '18px', margin: '24px 0 12px' },
  statsRow: { display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' },
  statCard: { background: '#fff', padding: '20px 28px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', minWidth: '120px', textAlign: 'center' },
  statNum: { fontSize: '32px', fontWeight: '700', color: '#1e3a5f' },
  statLabel: { color: '#888', fontSize: '13px', marginTop: '4px' },
  tableWrap: { background: '#fff', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', overflow: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: '#f7fafc' },
  th: { padding: '12px 16px', textAlign: 'left', fontSize: '13px', color: '#555', fontWeight: '600', borderBottom: '1px solid #e2e8f0' },
  tr: { borderBottom: '1px solid #f0f4f8' },
  td: { padding: '12px 16px', fontSize: '14px', color: '#333' },
  badge: { background: '#e8f0fe', color: '#1e3a5f', padding: '3px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: '600' },
  statusBadge: { fontWeight: '600', fontSize: '13px' },
  approveBtn: { padding: '5px 12px', background: '#d4edda', color: '#1a7f4b', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '6px', fontSize: '13px', fontWeight: '600' },
  rejectBtn: { padding: '5px 12px', background: '#fdecea', color: '#c0392b', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '6px', fontSize: '13px', fontWeight: '600' },
  deleteBtn: { padding: '5px 12px', background: '#fff0f0', color: '#c0392b', border: '1px solid #fcc', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' },
  card: { background: '#fff', padding: '24px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', marginBottom: '24px' },
  textarea: { width: '100%', padding: '10px', border: '1px solid #cbd5e0', borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box', marginBottom: '12px', resize: 'vertical' },
  primaryBtn: { padding: '10px 20px', background: '#1e3a5f', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' },
  notif: { background: '#fff', padding: '14px 18px', borderRadius: '8px', marginBottom: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', borderLeft: '3px solid #0d7377' },
  notifMsg: { margin: 0, fontSize: '14px', color: '#333' },
  notifTime: { margin: '4px 0 0', fontSize: '12px', color: '#aaa' },
  empty: { color: '#aaa', fontSize: '14px' },
  toast: { background: '#1e3a5f', color: '#fff', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  toastClose: { background: 'transparent', border: 'none', color: '#fff', fontSize: '18px', cursor: 'pointer' },
};