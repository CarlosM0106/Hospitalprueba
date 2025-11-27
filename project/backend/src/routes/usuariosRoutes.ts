import { Router } from 'express';
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js';
import * as usuariosController from '../controllers/usuariosController.js';

const router = Router();

router.use(authMiddleware);
router.use(adminMiddleware);

router.get('/', usuariosController.getAllUsuariosController);
router.post('/', usuariosController.createUsuarioController);
router.patch('/:id', usuariosController.updateUsuarioController);

export default router;
