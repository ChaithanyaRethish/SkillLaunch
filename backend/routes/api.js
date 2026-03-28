const express = require('express');
const router = express.Router();
const { getAllUsers, toggleUserStatus, deleteUser, getReports } = require('../controllers/userController');
const { submitFeedback, getContentFeedback } = require('../controllers/feedbackController');
const { updateProgress, getMyProgress } = require('../controllers/progressController');
const { getNotifications, markRead, sendAnnouncement } = require('../controllers/notificationController');
const { authenticate, authorizeRoles } = require('../middleware/auth');
 
// Admin - Users
router.get('/users', authenticate, authorizeRoles('Admin'), getAllUsers);
router.put('/users/:user_id/toggle', authenticate, authorizeRoles('Admin'), toggleUserStatus);
router.delete('/users/:user_id', authenticate, authorizeRoles('Admin'), deleteUser);
router.get('/reports', authenticate, authorizeRoles('Admin'), getReports);
 
// Feedback
router.post('/feedback', authenticate, authorizeRoles('Learner'), submitFeedback);
router.get('/feedback/:content_id', authenticate, getContentFeedback);
 
// Progress
router.post('/progress', authenticate, authorizeRoles('Learner'), updateProgress);
router.get('/progress', authenticate, authorizeRoles('Learner'), getMyProgress);
 
// Notifications
router.get('/notifications', authenticate, getNotifications);
router.put('/notifications/read', authenticate, markRead);
router.post('/notifications/announce', authenticate, authorizeRoles('Admin'), sendAnnouncement);
 
module.exports = router;