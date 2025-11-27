import bcrypt from 'bcryptjs';
import { prisma } from '../config/db.js';
import { CreateUserData } from '../types/index.js';

export async function getAllUsuarios() {
  return await prisma.usuario.findMany({
    include: { rol: true },
    orderBy: { nombre: 'asc' }
  });
}

export async function createUsuario(data: CreateUserData) {
  const { nombre, apellido, email, password, rolId } = data;

  const existingUser = await prisma.usuario.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error('El email ya está registrado');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  return await prisma.usuario.create({
    data: {
      nombre,
      apellido,
      email,
      passwordHash,
      rolId
    },
    include: { rol: true }
  });
}

export async function updateUsuario(id: string, data: Partial<CreateUserData> & { estado?: boolean }) {
  const updateData: any = {};

  if (data.nombre) updateData.nombre = data.nombre;
  if (data.apellido) updateData.apellido = data.apellido;
  if (data.rolId) updateData.rolId = data.rolId;
  if (data.estado !== undefined) updateData.estado = data.estado;
  if (data.password) {
    updateData.passwordHash = await bcrypt.hash(data.password, 10);
  }

  return await prisma.usuario.update({
    where: { id },
    data: updateData,
    include: { rol: true }
  });
}
