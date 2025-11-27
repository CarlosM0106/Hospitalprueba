import { useState, useEffect } from 'react';
import { apiClient } from '../lib/apiClient';
import { DashboardStats } from '../types/domain';
import { Package, Activity, CheckCircle } from 'lucide-react';

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await apiClient.get('/dashboard');
      setStats(data);
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Cargando...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Equipos Dentro</p>
              <p className="text-3xl font-bold text-hospital-700">{stats?.equiposDentro}</p>
            </div>
            <div className="bg-hospital-100 p-3 rounded-lg">
              <CheckCircle className="text-hospital-600" size={32} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Movimientos Hoy</p>
              <p className="text-3xl font-bold text-hospital-700">{stats?.movimientosHoy}</p>
            </div>
            <div className="bg-hospital-100 p-3 rounded-lg">
              <Activity className="text-hospital-600" size={32} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Equipos</p>
              <p className="text-3xl font-bold text-hospital-700">{stats?.totalEquipos}</p>
            </div>
            <div className="bg-hospital-100 p-3 rounded-lg">
              <Package className="text-hospital-600" size={32} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
