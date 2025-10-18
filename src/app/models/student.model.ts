export interface Student {
  id: number;
  nombre: string;
  correo: string;
  telefono?: string;
  estado: 'activo' | 'inactivo';
}
