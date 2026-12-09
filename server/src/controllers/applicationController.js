const db = require('../models/db');

exports.applyToJob = async (req, res) => {
  try {
    const { job_id, cover_note } = req.body;
    const resume_url = req.file ? `/uploads/resumes/${req.file.filename}` : req.body.resume_url;

    if (!resume_url) {
      return res.status(400).json({ message: 'Resume file is required to apply' });
    }

    const result = await db.query(
      `INSERT INTO applications (job_id, candidate_id, resume_url, cover_note)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [job_id, req.user.id, resume_url, cover_note || '']
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'You have already applied to this position' });
    }
    res.status(500).json({ message: 'Application submission failed', error: err.message });
  }
};

exports.getCandidateApplications = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT a.*, j.title AS job_title, j.company, j.location, j.job_type, j.salary_range
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       WHERE a.candidate_id = $1
       ORDER BY a.applied_at DESC`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch applications', error: err.message });
  }
};

exports.getJobApplicants = async (req, res) => {
  try {
    const { jobId } = req.params;
    const result = await db.query(
      `SELECT a.*, u.full_name, u.email, u.headline
       FROM applications a
       JOIN users u ON a.candidate_id = u.id
       JOIN jobs j ON a.job_id = j.id
       WHERE a.job_id = $1 AND j.recruiter_id = $2
       ORDER BY a.applied_at DESC`,
      [jobId, req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load applicants', error: err.message });
  }
};

exports.updatePipelineStage = async (req, res) => {
  try {
    const { id } = req.params;
    const { pipeline_stage } = req.body;
    const result = await db.query(
      `UPDATE applications
       SET pipeline_stage = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2 RETURNING *`,
      [pipeline_stage, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update candidate stage', error: err.message });
  }
};
