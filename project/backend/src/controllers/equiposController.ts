import { Response } from 'express';
import { AuthRequest } from '../types/index.js';
import * as equiposService from '../services/equiposService.js';

export async function getAllEquiposController(req: AuthRequest, res: Response) {
  try {
    const { marca, empresa, serial } = req.query;
    const equipos = await equiposService.getAllEquipos({
      marca: marca as string,
      empresa: empresa as string,
      serial: serial as string
    });
    res.json(equipos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getEquipoByIdController(req: AuthRequest, res: Response) {
  try {
    const equipo = await equiposService.getEquipoById(parseInt(req.params.id));
    if (!equipo) {
      return res.status(404).json({ error: 'Equipo no encontrado' });
    }
    res.json(equipo);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function createEquipoController(req: AuthRequest, res: Response) {
  try {
    const equipo = await equiposService.createEquipo(req.body);
    res.status(201).json(equipo);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function updateEquipoController(req: AuthRequest, res: Response) {
  try {
    const equipo = await equiposService.updateEquipo(parseInt(req.params.id), req.body);
    res.json(equipo);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}
