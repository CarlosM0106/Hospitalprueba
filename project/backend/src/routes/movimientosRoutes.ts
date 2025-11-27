import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import * as movimientosController from '../controllers/movimientosController.js';

const router = Router();

router.use(authMiddleware);

router.post('/entrada', movimientosController.registrarEntradaController);
router.post('/salida', movimientosController.registrarSalidaController);

export default router;
