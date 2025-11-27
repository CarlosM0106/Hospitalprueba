import { useState, useEffect } from 'react';
import { apiClient } from '../lib/apiClient';
import { RegistroMovimiento } from '../types/domain';

export function HistorialMovimientosPage() {
  const [movimientos, setMovimientos] = useState<RegistroMovimiento[]>([]);
  const [loading, setLoading] = useState(true);
  const [estadoFiltro, setEstadoFiltro] = useState('');

  useEffect(() => {
    loadHistorial();
  }, []);

  const loadHistorial = async () => {
    setLoading(true);
    try {
      const query = estadoFiltro ? `?estado=${estadoFiltro}` : '';
      const data = await apiClient.get(`/historial${query}`);
      setMovimientos(data);
    } catch (error) {
      console.error('Error al cargar historial:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('es-CO', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Historial de Movimientos</h1>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex gap-4">
          <select
            value={estadoFiltro}
            onChange={(e) => setEstadoFiltro(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-500 focus:border-transparent"
          >
            <option value="">Todos los estados</option>
            <option value="Dentro">Dentro</option>
            <option value="Fuera">Fuera</option>
          </select>
          <button
            onClick={loadHistorial}
            className="bg-hospital-600 text-white px-6 py-2 rounded-lg hover:bg-hospital-700 transition-colors"
          >
            Filtrar
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">Cargando...</div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Equipo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Serial</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Área</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Motivo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Entrada</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Salida</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {movimientos.map((mov) => (
                  <tr key={mov.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{mov.equipo.tipo}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{mov.equipo.serial}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{mov.areaDestino}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{mov.motivo}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{formatDate(mov.fechaHoraEntrada)}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {mov.fechaHoraSalida ? formatDate(mov.fechaHoraSalida) : '-'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        mov.estado === 'Dentro'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {mov.estado}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
