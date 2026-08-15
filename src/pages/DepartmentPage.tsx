// src/pages/DepartmentPage.tsx
import { useState, useEffect, useCallback } from 'react';
import type { Department, Employee, DepartmentName } from '../types';
import { mockEmployees, mockDepartments } from '../utils/mockData';
import DepartmentCard from '../components/DepartmentCard';
import StatsBadge from '../components/StatsBadge';
import FormField from '../components/FormField';

function DepartmentPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [search, setSearch] = useState<string>('');
  const [selectedEstado, setSelectedEstado] = useState<'activo' | 'inactivo' | ''>('');
  const [showForm, setShowForm] = useState<boolean>(false);

  // Campos del formulario
  const [newNombre, setNewNombre] = useState<DepartmentName>('Tecnología');
  const [newEncargado, setNewEncargado] = useState<string>('');
  const [newPresupuesto, setNewPresupuesto] = useState<number>(0);
  const [newUbicacion, setNewUbicacion] = useState<string>('');
  const [newEstado, setNewEstado] = useState<'activo' | 'inactivo'>('activo');

  const formFieldStyle = {
    padding: '8px 12px', border: '1px solid #cbd5e1',
    borderRadius: '6px', fontSize: '14px', color: '#1e293b', background: 'white', width: '100%',
    boxSizing: 'border-box' as const,
  };

  const departmentNames: DepartmentName[] = ['Tecnología', 'Recursos Humanos', 'Finanzas', 'Operaciones', 'Ventas'];

  useEffect(() => {
    const timer = setTimeout(() => {
      // Enriquecer cantidadEmpleados desde mockEmployees
      const enriched = mockDepartments.map(dept => ({
        ...dept,
        cantidadEmpleados: mockEmployees.filter(e => e.department === dept.nombre).length,
      }));
      setDepartments(enriched);
      setEmployees(mockEmployees);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredDepartments = departments.filter(dept => {
    const matchesSearch = dept.nombre.toLowerCase().includes(search.toLowerCase()) ||
                          dept.encargado.toLowerCase().includes(search.toLowerCase()) ||
                          dept.ubicacion.toLowerCase().includes(search.toLowerCase());
    const matchesEstado = !selectedEstado || dept.estado === selectedEstado;
    return matchesSearch && matchesEstado;
  });

  const totalDepartments = departments.length;
  const activeDepartments = departments.filter(d => d.estado === 'activo').length;
  const inactiveDepartments = departments.filter(d => d.estado === 'inactivo').length;
  const totalBudget = departments.reduce((sum, d) => sum + d.presupuesto, 0);

  const handleDeleteDepartment = useCallback((id: number) => {
    if (!confirm('¿Estás seguro de eliminar este departamento?')) return;
    setDepartments(prev => prev.filter(d => d.id !== id));
  }, []);

  const handleAddDepartment = useCallback(() => {
    if (!newNombre || !newEncargado.trim() || !newUbicacion.trim()) return;

    const newDept: Department = {
      id: Date.now(),
      nombre: newNombre,
      encargado: newEncargado.trim(),
      cantidadEmpleados: employees.filter(e => e.department === newNombre).length,
      presupuesto: Number(newPresupuesto) || 0,
      ubicacion: newUbicacion.trim(),
      estado: newEstado,
    };

    setDepartments(prev => [...prev, newDept]);
    setNewNombre('Tecnología');
    setNewEncargado('');
    setNewPresupuesto(0);
    setNewUbicacion('');
    setNewEstado('activo');
    setShowForm(false);
  }, [newNombre, newEncargado, newPresupuesto, newUbicacion, newEstado, employees]);

  return (
    <div style={{ padding: '24px' }}>
      {/* Encabezado */}
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, color: '#1e293b' }}>Gestión de Departamentos</h2>
          <p style={{ margin: '4px 0 0', color: '#64748b' }}>
            {filteredDepartments.length} de {departments.length} departamentos
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '8px 16px', background: '#1e40af', color: 'white',
            border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px'
          }}
        >
          + Agregar departamento
        </button>
      </div>

      {/* Estadísticas */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <StatsBadge label="Total departamentos" value={totalDepartments} color="#2563eb" />
        <StatsBadge label="Activos" value={activeDepartments} color="#16a34a" />
        <StatsBadge label="Inactivos" value={inactiveDepartments} color="#d44444" />
        <StatsBadge label="Presupuesto total" value={totalBudget} color="#7c3aed" />
      </div>

      {/* Formulario */}
      {showForm && (
        <div style={{
          padding: '16px', marginBottom: '24px',
          background: 'white', borderRadius: '8px', border: '1px solid #bfdbfe'
        }}>
          <p style={{ margin: '0 0 12px', fontWeight: 600, color: '#1e293b' }}>Nuevo departamento</p>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '12px', marginBottom: '16px'
          }}>
            <FormField label="Nombre *">
              <select
                value={newNombre}
                onChange={(e) => setNewNombre(e.target.value as DepartmentName)}
                autoFocus
                style={formFieldStyle}
              >
                {departmentNames.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </FormField>

            <FormField label="Encargado *">
              <input
                type="text"
                value={newEncargado}
                onChange={(e) => setNewEncargado(e.target.value)}
                placeholder="Ej. Juan Pérez"
                style={formFieldStyle}
              />
            </FormField>

            <FormField label="Presupuesto (Q)">
              <input
                type="number"
                min="0"
                value={newPresupuesto}
                onChange={(e) => setNewPresupuesto(Number(e.target.value) || 0)}
                placeholder="Ej. 50000"
                style={formFieldStyle}
              />
            </FormField>

            <FormField label="Ubicación *">
              <input
                type="text"
                value={newUbicacion}
                onChange={(e) => setNewUbicacion(e.target.value)}
                placeholder="Ej. Edificio A, Piso 3"
                style={formFieldStyle}
              />
            </FormField>

            <FormField label="Estado *">
              <select
                value={newEstado}
                onChange={(e) => setNewEstado(e.target.value as 'activo' | 'inactivo')}
                style={formFieldStyle}
              >
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </FormField>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={handleAddDepartment} style={{
              padding: '8px 16px', background: '#16a34a', color: 'white',
              border: 'none', borderRadius: '6px', cursor: 'pointer'
            }}>
              Guardar
            </button>
            <button onClick={() => setShowForm(false)} style={{
              padding: '8px 16px', background: '#e2e8f0', color: '#475569',
              border: 'none', borderRadius: '6px', cursor: 'pointer'
            }}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Filtros */}
      <div style={{
        display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end',
        marginBottom: '24px', padding: '16px',
        background: 'white', borderRadius: '8px', border: '1px solid #e2e8f0'
      }}>
        <FormField label="Buscar" style={{ flex: '1', minWidth: '220px' }}>
          <input
            type="text"
            placeholder="Buscar por nombre, encargado o ubicación..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: '8px 12px', border: '1px solid #cbd5e1',
              borderRadius: '6px', fontSize: '14px', color: '#1e293b', background: 'white'
            }}
          />
        </FormField>

        <FormField label="Estado" style={{ minWidth: '160px' }}>
          <select
            value={selectedEstado}
            onChange={(e) => setSelectedEstado(e.target.value as 'activo' | 'inactivo' | '')}
            style={{
              padding: '8px 12px', border: '1px solid #cbd5e1',
              borderRadius: '6px', fontSize: '14px', color: '#1e293b', background: 'white'
            }}
          >
            <option value="">Todos los estados</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </FormField>

        {(search || selectedEstado) && (
          <button
            onClick={() => { setSearch(''); setSelectedEstado(''); }}
            style={{
              padding: '8px 12px', background: '#fee2e2', color: '#dc2626',
              border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px'
            }}
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Cargando */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          <p>Cargando departamentos...</p>
        </div>
      )}

      {/* Sin resultados */}
      {!loading && filteredDepartments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          <p>No se encontraron departamentos con los filtros aplicados.</p>
        </div>
      )}

      {/* Lista */}
      {!loading && filteredDepartments.length > 0 && (
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {filteredDepartments.map(dept => (
            <div key={dept.id} style={{ position: 'relative' }}>
              <button
                onClick={() => handleDeleteDepartment(dept.id)}
                aria-label="Eliminar departamento"
                title="Eliminar departamento"
                style={{
                  position: 'absolute', top: '-10px', right: '-10px', zIndex: 1,
                  width: '24px', height: '24px', borderRadius: '50%',
                  border: '2px solid white', background: '#ef4444', color: 'white',
                  cursor: 'pointer', fontSize: '14px', lineHeight: '20px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.25)'
                }}
              >
                ×
              </button>
              <DepartmentCard department={dept} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DepartmentPage;