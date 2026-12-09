const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { authenticate, requireRole } = require('../middleware/authMiddleware');
const uploadResume = require('../middleware/uploadMiddleware');

router.post(
  '/apply',
  authenticate,
  requireRole('candidate'),
  uploadResume.single('resume'),
  applicationController.applyToJob
);
router.get('/my-applications', authenticate, requireRole('candidate'), applicationController.getCandidateApplications);
router.get('/job/:jobId', authenticate, requireRole('recruiter'), applicationController.getJobApplicants);
router.patch('/:id/stage', authenticate, requireRole('recruiter'), applicationController.updatePipelineStage);

module.exports = router;
