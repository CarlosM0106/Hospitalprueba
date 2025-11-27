import { prisma } from '../config/db.js';
import { CreateEquipoData } from '../types/index.js';

export async function getAllEquipos(filters?: { marca?: string; empresa?: string; serial?: string }) {
  const where: any = { activo: true };

  if (filters?.marca) {
    where.marca = { contains: filters.marca, mode: 'insensitive' };
  }
  if (filters?.empresa) {
    where.empresaTercero = { contains: filters.empresa, mode: 'insensitive' };
  }
  if (filters?.serial) {
    where.serial = { contains: filters.serial, mode: 'insensitive' };
  }

  return await prisma.equipoExterno.findMany({
    where,
    orderBy: { id: 'desc' }
  });
}

export async function getEquipoById(id: number) {
  return await prisma.equipoExterno.findUnique({
    where: { id }
  });
}

export async function createEquipo(data: CreateEquipoData) {
  const existingSerial = await prisma.equipoExterno.findUnique({ where: { serial: data.serial } });
  if (existingSerial) {
    throw new Error('El serial ya existe');
  }

  return await prisma.equipoExterno.create({
    data
  });
}

export async function updateEquipo(id: number, data: Partial<CreateEquipoData>) {
  return await prisma.equipoExterno.update({
    where: { id },
    data
  });
}
