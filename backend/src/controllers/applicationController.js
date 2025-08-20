import Application from '../models/Application.js';
import Job from '../models/Job.js';

export const applyToJob = async (req, res) => {
  try {
    const jobId = req.params.jobId;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (!req.file) return res.status(400).json({ message: 'Resume is required' });
    const app = await Application.create({
      job: jobId,
      user: req.user.id,
      resumePath: req.file.path.replace('\\', '/')
    });
    res.status(201).json(app);
  } catch (e) {
    if (e.code === 11000) return res.status(400).json({ message: 'You already applied to this job' });
    res.status(500).json({ message: e.message });
  }
};
