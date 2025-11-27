import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../lib/apiClient';
import { EquipoExterno } from '../types/domain';
import { useAuth } from '../context/AuthContext';
import { Plus, Search } from 'lucide-react';

export function EquiposListPage() {
  const [equipos, setEquipos] = useState<EquipoExterno[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchSerial, setSearchSerial] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadEquipos();
  }, []);

  const loadEquipos = async () => {
    try {
      const data = await apiClient.get('/equipos');
      setEquipos(data);
    } catch (error) {
      console.error('Error al cargar equipos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const query = searchSerial ? `?serial=${searchSerial}` : '';
      const data = await apiClient.get(`/equipos${query}`);
      setEquipos(data);
    } catch (error) {
      console.error('Error en búsqueda:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Equipos Externos</h1>
        {user?.rol === 'ADMIN' && (
          <button
            onClick={() => navigate('/equipos/nuevo')}
            className="flex items-center gap-2 bg-hospital-600 text-white px-4 py-2 rounded-lg hover:bg-hospital-700 transition-colors"
          >
            <Plus size={20} />
            Nuevo Equipo
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Buscar por serial..."
              value={searchSerial}
              onChange={(e) => setSearchSerial(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hospital-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={handleSearch}
            className="flex items-center gap-2 bg-hospital-600 text-white px-6 py-2 rounded-lg hover:bg-hospital-700 transition-colors"
          >
            <Search size={20} />
            Buscar
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">Cargando...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {equipos.map((equipo) => (
            <div key={equipo.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <h3 className="font-bold text-lg text-gray-800 mb-4">{equipo.tipo}</h3>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium text-gray-600">Marca:</span> {equipo.marca}</p>
                <p><span className="font-medium text-gray-600">Modelo:</span> {equipo.modelo}</p>
                <p><span className="font-medium text-gray-600">Serial:</span> {equipo.serial}</p>
                <p><span className="font-medium text-gray-600">Empresa:</span> {equipo.empresaTercero}</p>
                <p><span className="font-medium text-gray-600">Contacto:</span> {equipo.contacto}</p>
                <p><span className="font-medium text-gray-600">Teléfono:</span> {equipo.telefonoContacto}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
