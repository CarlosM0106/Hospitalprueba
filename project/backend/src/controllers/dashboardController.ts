import { Response } from 'express';
import { AuthRequest } from '../types/index.js';
import * as movimientosService from '../services/movimientosService.js';

export async function getDashboardStatsController(req: AuthRequest, res: Response) {
  try {
    const stats = await movimientosService.getDashboardStats();
    res.json(stats);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
