const db = require('../models/db');

exports.getAllJobs = async (req, res) => {
  try {
    const { search, location, job_type } = req.query;
    let query = `SELECT * FROM jobs WHERE status = 'Open'`;
    const params = [];

    if (search) {
      params.push(`%${search}%`);
      query += ` AND (title ILIKE $${params.length} OR company ILIKE $${params.length})`;
    }
    if (location) {
      params.push(`%${location}%`);
      query += ` AND location ILIKE $${params.length}`;
    }
    if (job_type) {
      params.push(job_type);
      query += ` AND job_type = $${params.length}`;
    }

    query += ` ORDER BY created_at DESC`;
    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch jobs', error: err.message });
  }
};

exports.createJob = async (req, res) => {
  try {
    const { title, company, location, job_type, salary_range, description, requirements } = req.body;
    const result = await db.query(
      `INSERT INTO jobs (recruiter_id, title, company, location, job_type, salary_range, description, requirements)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [req.user.id, title, company, location, job_type, salary_range, description, requirements]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Failed to publish job', error: err.message });
  }
};

exports.getRecruiterJobs = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT j.*, COUNT(a.id)::int AS applicant_count
       FROM jobs j
       LEFT JOIN applications a ON j.id = a.job_id
       WHERE j.recruiter_id = $1
       GROUP BY j.id
       ORDER BY j.created_at DESC`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load recruiter jobs', error: err.message });
  }
};
