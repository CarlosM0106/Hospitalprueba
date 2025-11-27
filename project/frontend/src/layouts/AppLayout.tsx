import { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Package, LogIn, LogOut, History, Users } from 'lucide-react';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/equipos', label: 'Equipos', icon: Package },
    { path: '/registrar-entrada', label: 'Registrar Entrada', icon: LogIn },
    { path: '/registrar-salida', label: 'Registrar Salida', icon: LogOut },
    { path: '/historial', label: 'Historial', icon: History },
  ];

  if (user?.rol === 'ADMIN') {
    menuItems.push({ path: '/usuarios', label: 'Usuarios', icon: Users });
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-hospital-700 text-white flex flex-col">
        <div className="p-6 border-b border-hospital-600">
          <h1 className="text-xl font-bold">Control Equipos</h1>
          <p className="text-sm text-hospital-200 mt-1">Hospital</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(path)
                  ? 'bg-hospital-600 text-white'
                  : 'text-hospital-100 hover:bg-hospital-600/50'
              }`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-hospital-600">
          <div className="mb-3 px-4">
            <p className="text-sm font-medium">{user?.nombre} {user?.apellido}</p>
            <p className="text-xs text-hospital-200">{user?.rol}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-hospital-100 hover:bg-hospital-600/50 transition-colors"
          >
            <LogOut size={20} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
