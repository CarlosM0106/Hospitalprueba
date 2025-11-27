export interface Usuario {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  estado: boolean;
  rolId: number;
  rol: {
    id: number;
    nombre: string;
  };
}

export interface EquipoExterno {
  id: number;
  tipo: string;
  marca: string;
  modelo: string;
  serial: string;
  empresaTercero: string;
  contacto: string;
  telefonoContacto: string;
  activo: boolean;
}

export interface RegistroMovimiento {
  id: number;
  equipoId: number;
  fechaHoraEntrada: string;
  fechaHoraSalida?: string;
  areaDestino: string;
  motivo: string;
  estado: string;
  fotoUrl?: string;
  observacion?: string;
  registradoPorId: string;
  equipo: EquipoExterno;
  registradoPor: Usuario;
}

export interface DashboardStats {
  equiposDentro: number;
  movimientosHoy: number;
  totalEquipos: number;
}

export interface AuthUser {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  rol: string;
}
