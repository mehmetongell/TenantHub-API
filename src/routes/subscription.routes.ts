import { Router } from 'express';
import { createSession } from '../controllers/subscription.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.post('/create-checkout', authenticate, authorize([Role.OWNER]), createSession);

export default router;