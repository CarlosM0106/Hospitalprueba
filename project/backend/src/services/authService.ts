import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/db.js';
import { LoginData } from '../types/index.js';

const JWT_SECRET = process.env.JWT_SECRET || 'clave_super_secreta';

export async function login(data: LoginData) {
  const { email, password } = data;

  const usuario = await prisma.usuario.findUnique({
    where: { email },
    include: { rol: true }
  });

  if (!usuario) {
    throw new Error('Credenciales inválidas');
  }

  if (!usuario.estado) {
    throw new Error('Usuario inactivo');
  }

  const isValidPassword = await bcrypt.compare(password, usuario.passwordHash);

  if (!isValidPassword) {
    throw new Error('Credenciales inválidas');
  }

  const token = jwt.sign(
    { id: usuario.id, rolId: usuario.rolId, rolNombre: usuario.rol.nombre },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  return {
    token,
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      rol: usuario.rol.nombre
    }
  };
}
