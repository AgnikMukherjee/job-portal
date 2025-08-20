import Job from '../models/Job.js';
import Application from '../models/Application.js';

export const createJob = async (req, res) => {
  try {
    const job = await Job.create({ ...req.body, postedBy: req.user.id });
    res.status(201).json(job);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

export const listJobs = async (req, res) => {
  try {
    const { type, company, location, q, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (company) filter.company = new RegExp(company, 'i');
    if (location) filter.location = new RegExp(location, 'i');
    if (q) filter.$or = [{ title: new RegExp(q, 'i') }, { company: new RegExp(q, 'i') }];

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Job.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Job.countDocuments(filter)
    ]);
    res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    await Application.deleteMany({ job: job._id });
    res.json({ message: 'Job deleted' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const listApplicationsForJob = async (req, res) => {
  try {
    const apps = await Application.find({ job: req.params.id }).populate('user', 'name email');
    res.json(apps);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
