import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { EquiposListPage } from './pages/EquiposListPage';
import { EquipoFormPage } from './pages/EquipoFormPage';
import { RegistrarEntradaPage } from './pages/RegistrarEntradaPage';
import { RegistrarSalidaPage } from './pages/RegistrarSalidaPage';
import { HistorialMovimientosPage } from './pages/HistorialMovimientosPage';
import { UsuariosPage } from './pages/UsuariosPage';
import { AppLayout } from './layouts/AppLayout';

function PrivateRoute({ children }: { children: JSX.Element }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  }

  return user ? children : <Navigate to="/login" />;
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <AppLayout>
                <DashboardPage />
              </AppLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/equipos"
          element={
            <PrivateRoute>
              <AppLayout>
                <EquiposListPage />
              </AppLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/equipos/nuevo"
          element={
            <PrivateRoute>
              <AppLayout>
                <EquipoFormPage />
              </AppLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/registrar-entrada"
          element={
            <PrivateRoute>
              <AppLayout>
                <RegistrarEntradaPage />
              </AppLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/registrar-salida"
          element={
            <PrivateRoute>
              <AppLayout>
                <RegistrarSalidaPage />
              </AppLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/historial"
          element={
            <PrivateRoute>
              <AppLayout>
                <HistorialMovimientosPage />
              </AppLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/usuarios"
          element={
            <PrivateRoute>
              <AppLayout>
                <UsuariosPage />
              </AppLayout>
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}
