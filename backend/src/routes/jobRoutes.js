import { Router } from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import { createJob, listJobs, getJob, updateJob, deleteJob, listApplicationsForJob } from '../controllers/jobController.js';

const router = Router();

router.get('/', listJobs);
router.get('/:id', getJob);

router.post('/', authenticate, authorize(['admin']), createJob);
router.put('/:id', authenticate, authorize(['admin']), updateJob);
router.delete('/:id', authenticate, authorize(['admin']), deleteJob);

// admin view applications for a job
router.get('/:id/applications', authenticate, authorize(['admin']), listApplicationsForJob);

export default router;
