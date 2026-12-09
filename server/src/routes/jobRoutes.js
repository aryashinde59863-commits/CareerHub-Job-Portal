const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const { authenticate, requireRole } = require('../middleware/authMiddleware');

router.get('/', jobController.getAllJobs);
router.post('/', authenticate, requireRole('recruiter'), jobController.createJob);
router.get('/recruiter/mine', authenticate, requireRole('recruiter'), jobController.getRecruiterJobs);

module.exports = router;
