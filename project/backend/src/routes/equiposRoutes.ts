import { Router } from 'express';
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js';
import * as equiposController from '../controllers/equiposController.js';

const router = Router();

router.use(authMiddleware);

router.get('/', equiposController.getAllEquiposController);
router.get('/:id', equiposController.getEquipoByIdController);
router.post('/', adminMiddleware, equiposController.createEquipoController);
router.put('/:id', adminMiddleware, equiposController.updateEquipoController);

export default router;
