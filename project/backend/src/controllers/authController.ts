import { Request, Response } from 'express';
import * as authService from '../services/authService.js';

export async function loginController(req: Request, res: Response) {
  try {
    const result = await authService.login(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
}
