import { prisma } from '../config/db.js';
import { RegistrarEntradaData, RegistrarSalidaData } from '../types/index.js';

export async function registrarEntrada(data: RegistrarEntradaData, usuarioId: string) {
  const equipo = await prisma.equipoExterno.findUnique({ where: { id: data.equipoId } });
  if (!equipo) {
    throw new Error('Equipo no encontrado');
  }

  return await prisma.registroMovimiento.create({
    data: {
      equipoId: data.equipoId,
      fechaHoraEntrada: new Date(),
      areaDestino: data.areaDestino,
      motivo: data.motivo,
      estado: 'Dentro',
      observacion: data.observacion,
      fotoUrl: data.fotoUrl,
      registradoPorId: usuarioId
    },
    include: {
      equipo: true,
      registradoPor: { include: { rol: true } }
    }
  });
}

export async function registrarSalida(data: RegistrarSalidaData, usuarioId: string) {
  const ultimoMovimiento = await prisma.registroMovimiento.findFirst({
    where: {
      equipoId: data.equipoId,
      estado: 'Dentro',
      fechaHoraSalida: null
    },
    orderBy: { fechaHoraEntrada: 'desc' }
  });

  if (!ultimoMovimiento) {
    throw new Error('No hay registro de entrada activo para este equipo');
  }

  return await prisma.registroMovimiento.update({
    where: { id: ultimoMovimiento.id },
    data: {
      fechaHoraSalida: new Date(),
      estado: 'Fuera',
      observacion: data.observacion || ultimoMovimiento.observacion
    },
    include: {
      equipo: true,
      registradoPor: { include: { rol: true } }
    }
  });
}

export async function getHistorial(filters?: {
  estado?: string;
  marca?: string;
  empresa?: string;
  serial?: string;
  fechaInicio?: Date;
  fechaFin?: Date;
}) {
  const where: any = {};

  if (filters?.estado) {
    where.estado = filters.estado;
  }

  if (filters?.marca || filters?.empresa || filters?.serial) {
    where.equipo = {};
    if (filters.marca) {
      where.equipo.marca = { contains: filters.marca, mode: 'insensitive' };
    }
    if (filters.empresa) {
      where.equipo.empresaTercero = { contains: filters.empresa, mode: 'insensitive' };
    }
    if (filters.serial) {
      where.equipo.serial = { contains: filters.serial, mode: 'insensitive' };
    }
  }

  if (filters?.fechaInicio || filters?.fechaFin) {
    where.fechaHoraEntrada = {};
    if (filters.fechaInicio) {
      where.fechaHoraEntrada.gte = filters.fechaInicio;
    }
    if (filters.fechaFin) {
      where.fechaHoraEntrada.lte = filters.fechaFin;
    }
  }

  return await prisma.registroMovimiento.findMany({
    where,
    include: {
      equipo: true,
      registradoPor: { include: { rol: true } }
    },
    orderBy: { fechaHoraEntrada: 'desc' }
  });
}

export async function getDashboardStats() {
  const equiposDentro = await prisma.registroMovimiento.count({
    where: { estado: 'Dentro', fechaHoraSalida: null }
  });

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const manana = new Date(hoy);
  manana.setDate(manana.getDate() + 1);

  const movimientosHoy = await prisma.registroMovimiento.count({
    where: {
      fechaHoraEntrada: {
        gte: hoy,
        lt: manana
      }
    }
  });

  const totalEquipos = await prisma.equipoExterno.count({ where: { activo: true } });

  return {
    equiposDentro,
    movimientosHoy,
    totalEquipos
  };
}
