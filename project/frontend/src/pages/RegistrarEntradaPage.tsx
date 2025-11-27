import { useState, useEffect, FormEvent } from 'react';
import { apiClient } from '../lib/apiClient';
import { EquipoExterno } from '../types/domain';

export function RegistrarEntradaPage() {
  const [equipos, setEquipos] = useState<EquipoExterno[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    equipoId: '',
    areaDestino: '',
    motivo: '',
    observacion: '',
    fotoUrl: ''
  });

  useEffect(() => {
    loadEquipos();
  }, []);

  const loadEquipos = async () => {
    try {
      const data = await apiClient.get('/equipos');
      setEquipos(data);
    } catch (error) {
      console.error('Error al cargar equipos:', error);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await apiClient.post('/movimientos/entrada', {
        ...formData,
        equipoId: parseInt(formData.equipoId)
      });
      setSuccess('Entrada registrada exitosamente');
      setFormData({
        equipoId: '',
        areaDestino: '',
        motivo: '',
        observacion: '',
        fotoUrl: ''
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Registrar Entrada</h1>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
              {success}
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Equipo</label>
            <select
              required
              value={formData.equipoId}
              onChange={(e) => setFormData({ ...formData, equipoId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-500 focus:border-transparent"
            >
              <option value="">Seleccionar equipo</option>
              {equipos.map((equipo) => (
                <option key={equipo.id} value={equipo.id}>
                  {equipo.tipo} - {equipo.marca} ({equipo.serial})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Área Destino</label>
            <input
              type="text"
              required
              value={formData.areaDestino}
              onChange={(e) => setFormData({ ...formData, areaDestino: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-500 focus:border-transparent"
              placeholder="Ej: Piso 3, Sala de Operaciones"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Motivo</label>
            <input
              type="text"
              required
              value={formData.motivo}
              onChange={(e) => setFormData({ ...formData, motivo: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-500 focus:border-transparent"
              placeholder="Ej: Mantenimiento, Reparación"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Observación</label>
            <textarea
              value={formData.observacion}
              onChange={(e) => setFormData({ ...formData, observacion: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">URL Foto (opcional)</label>
            <input
              type="text"
              value={formData.fotoUrl}
              onChange={(e) => setFormData({ ...formData, fotoUrl: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-hospital-600 text-white py-3 rounded-lg font-medium hover:bg-hospital-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Registrando...' : 'Registrar Entrada'}
          </button>
        </form>
      </div>
    </div>
  );
}
