import { Response } from 'express';
import { AuthRequest } from '../types/index.js';
import * as movimientosService from '../services/movimientosService.js';

export async function registrarEntradaController(req: AuthRequest, res: Response) {
  try {
    const movimiento = await movimientosService.registrarEntrada(req.body, req.user!.id);
    res.status(201).json(movimiento);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function registrarSalidaController(req: AuthRequest, res: Response) {
  try {
    const movimiento = await movimientosService.registrarSalida(req.body, req.user!.id);
    res.json(movimiento);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function getHistorialController(req: AuthRequest, res: Response) {
  try {
    const { estado, marca, empresa, serial, fechaInicio, fechaFin } = req.query;

    const filters: any = {};
    if (estado) filters.estado = estado as string;
    if (marca) filters.marca = marca as string;
    if (empresa) filters.empresa = empresa as string;
    if (serial) filters.serial = serial as string;
    if (fechaInicio) filters.fechaInicio = new Date(fechaInicio as string);
    if (fechaFin) filters.fechaFin = new Date(fechaFin as string);

    const historial = await movimientosService.getHistorial(filters);
    res.json(historial);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
