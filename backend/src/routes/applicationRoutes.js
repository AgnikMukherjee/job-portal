import { Router } from 'express';
import { authenticate, authorize } from '../middleware/authMiddleware.js';
import { applyToJob } from '../controllers/applicationController.js';
import { uploadResume } from '../middleware/upload.js';

const router = Router();

router.post('/:jobId', authenticate, authorize(['user']), uploadResume, applyToJob);

export default router;
