import { Router } from 'express';
import { create, getAll, remove } from '../controllers/product.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { Role } from '@prisma/client';

const router = Router();

router.use(authenticate);

router.get('/', getAll);

router.post('/', create);

router.post('/', authorize([Role.ADMIN, Role.OWNER]), create);

router.delete('/:id', authorize([Role.OWNER]), remove);

export default router;