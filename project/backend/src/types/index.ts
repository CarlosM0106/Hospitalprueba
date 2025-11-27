import { Request } from 'express';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    rolId: number;
    rolNombre: string;
  };
}

export interface LoginData {
  email: string;
  password: string;
}

export interface CreateUserData {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  rolId: number;
}

export interface CreateEquipoData {
  tipo: string;
  marca: string;
  modelo: string;
  serial: string;
  empresaTercero: string;
  contacto: string;
  telefonoContacto: string;
}

export interface RegistrarEntradaData {
  equipoId: number;
  areaDestino: string;
  motivo: string;
  observacion?: string;
  fotoUrl?: string;
}

export interface RegistrarSalidaData {
  equipoId: number;
  observacion?: string;
}
