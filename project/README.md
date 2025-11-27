# Sistema de Control de Equipos Externos - Hospital

Full-stack application for managing external medical equipment in a hospital environment.

## Tech Stack

**Backend:**
- Node.js 18 + TypeScript + Express
- PostgreSQL (local/Azure)
- Prisma ORM
- JWT Authentication

**Frontend:**
- React 18 + TypeScript + Vite
- React Router
- Tailwind CSS
- Lucide React Icons

## Project Structure

```
/backend          - Express API server
  /src
    /controllers  - Request handlers
    /routes       - API routes
    /services     - Business logic
    /middleware   - Auth middleware
    /config       - Database connection
    /types        - TypeScript types
  /prisma
    schema.prisma - Database schema

/frontend         - React SPA
  /src
    /pages        - Route components
    /layouts      - App layout
    /context      - Auth context
    /lib          - API client
    /types        - TypeScript types
```

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/hospital
JWT_SECRET=clave_super_secreta
PORT=3001
```

4. Run Prisma migrations:
```bash
npm run prisma:generate
npm run prisma:migrate
```

5. Start development server:
```bash
npm run dev
```

Backend runs on http://localhost:3001

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend runs on http://localhost:5173

## Azure PostgreSQL Configuration

To connect to Azure PostgreSQL, update the `DATABASE_URL` in backend `.env`:

```env
DATABASE_URL=postgresql://<user>@<server>:<password>@<server>.postgres.database.azure.com:5432/<database>?sslmode=require
```

Example:
```env
DATABASE_URL=postgresql://adminuser@myserver:MyP@ssw0rd@myserver.postgres.database.azure.com:5432/hospitaldb?sslmode=require
```

## Database Schema

- **Rol**: User roles (ADMIN, SEGURIDAD, BIOMEDICO)
- **Usuario**: System users with authentication
- **EquipoExterno**: External equipment catalog
- **RegistroMovimiento**: Entry/exit movement logs

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Usuarios (ADMIN only)
- `GET /api/usuarios` - List all users
- `POST /api/usuarios` - Create user
- `PATCH /api/usuarios/:id` - Update user

### Equipos
- `GET /api/equipos` - List equipment
- `GET /api/equipos/:id` - Get equipment by ID
- `POST /api/equipos` - Create equipment (ADMIN)
- `PUT /api/equipos/:id` - Update equipment (ADMIN)

### Movimientos
- `POST /api/movimientos/entrada` - Register entry
- `POST /api/movimientos/salida` - Register exit

### Historial
- `GET /api/historial` - Get movement history with filters

### Dashboard
- `GET /api/dashboard` - Get statistics

## Default Users

After running migrations, seed the database with initial roles:

```sql
INSERT INTO "Rol" (nombre) VALUES
  ('ADMIN'),
  ('SEGURIDAD'),
  ('BIOMEDICO');
```

Create admin user (password: admin123):
```sql
INSERT INTO "Usuario" (id, nombre, apellido, email, "passwordHash", "rolId")
VALUES (
  gen_random_uuid(),
  'Admin',
  'Sistema',
  'admin@hospital.com',
  '$2a$10$X4qJ4YLZqJ4YLZqJ4YLZqOqJ4YLZqJ4YLZqJ4YLZqJ4YLZqJ4YLZq',
  1
);
```

## Features

- JWT-based authentication
- Role-based access control
- Equipment catalog management
- Entry/exit registration
- Movement history with filters
- Dashboard with statistics
- User management (ADMIN only)

## Security

- Passwords hashed with bcrypt
- Protected routes with JWT middleware
- Admin-only endpoints
- CORS enabled for frontend

## Development

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

**Build:**
```bash
cd backend
npm run build

cd frontend
npm run build
```
