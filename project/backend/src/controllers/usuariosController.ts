import { Response } from 'express';
import { AuthRequest } from '../types/index.js';
import * as usuariosService from '../services/usuariosService.js';

export async function getAllUsuariosController(req: AuthRequest, res: Response) {
  try {
    const usuarios = await usuariosService.getAllUsuarios();
    res.json(usuarios);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function createUsuarioController(req: AuthRequest, res: Response) {
  try {
    const usuario = await usuariosService.createUsuario(req.body);
    res.status(201).json(usuario);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function updateUsuarioController(req: AuthRequest, res: Response) {
  try {
    const usuario = await usuariosService.updateUsuario(req.params.id, req.body);
    res.json(usuario);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}
