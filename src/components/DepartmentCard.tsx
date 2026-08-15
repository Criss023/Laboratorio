// src/components/DepartmentCard.tsx
import type { Department } from '../types';

interface DepartmentCardProps {
  department: Department;
  onSelect?: (department: Department) => void;
}

const statusColors: Record<string, string> = {
  activo: "#dcfce7",
  inactivo: "#fee2e2",
};

const statusLabels: Record<string, string> = {
  activo: "Activo",
  inactivo: "Inactivo",
};

function DepartmentCard({ department, onSelect }: DepartmentCardProps) {
    const { nombre, encargado, cantidadEmpleados, presupuesto, ubicacion, estado } = department;
    
    return (
        <div
            onClick={() => onSelect?.(department)}
            style={{
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                padding: '16px',
                maxWidth: '300px',
                cursor: onSelect ? 'pointer' : 'default',
            }}
        >
            <h3 style={{ margin: 0, fontSize: '16px' }}>{nombre}</h3>
            <p style={{ margin: '2px 0 0', fontSize: '14px', color: '#64748b' }}>Encargado: {encargado}</p>
            <p style={{ margin: '2px 0 0', fontSize: '14px', color: '#64748b' }}>Empleados: {cantidadEmpleados}</p>
            <p style={{ margin: '2px 0 0', fontSize: '14px', color: '#64748b' }}>Presupuesto: ${presupuesto.toLocaleString()}</p>
            <p style={{ margin: '2px 0 0', fontSize: '14px', color: '#64748b' }}>Ubicación: {ubicacion}</p> 
            <span style={{
                background: statusColors[estado],
                padding: '2px 8px', borderRadius: '12px', fontSize: '12px'
            }}>
                {statusLabels[estado]}
            </span>
        </div>
    );
}
export default DepartmentCard