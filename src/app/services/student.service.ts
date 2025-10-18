import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [
    {
      id: 1,
      nombre: 'María García',
      correo: 'maria@email.com',
      telefono: '123-456-7890',
      estado: 'activo'
    },
    {
      id: 2,
      nombre: 'Carlos López',
      correo: 'carlos@email.com',
      telefono: '098-765-4321',
      estado: 'activo'
    },
    {
      id: 3,
      nombre: 'Ana Rodríguez',
      correo: 'ana@email.com',
      telefono: '555-123-4567',
      estado: 'inactivo' // Ejemplo de estudiante inactivo
    }
  ];
  
  private nextId = 4;

  // ✅ Obtener todos los estudiantes
  getStudents(): Student[] {
    return this.students;
  }

  // ✅ Obtener solo estudiantes activos
  getActiveStudents(): Student[] {
    return this.students.filter(student => student.estado === 'activo');
  }

  // ✅ Obtener solo estudiantes inactivos
  getInactiveStudents(): Student[] {
    return this.students.filter(student => student.estado === 'inactivo');
  }

  // ✅ Agregar nuevo estudiante
  addStudent(student: Student): void {
    const newStudent: Student = {
      id: this.nextId++,
      nombre: student.nombre,
      correo: student.correo,
      telefono: student.telefono || '',
      estado: 'activo' // Siempre activo al crear
    };
    this.students.push(newStudent);
  }

  // ✅ Actualizar estudiante existente
  updateStudent(updatedStudent: Student): void {
    const index = this.students.findIndex(s => s.id === updatedStudent.id);
    if (index !== -1) {
      this.students[index] = {
        ...this.students[index],
        ...updatedStudent
      };
    }
  }

  // ✅ ELIMINACIÓN LÓGICA: Cambiar estado a inactivo
  deleteStudent(id: number): void {
    const index = this.students.findIndex(s => s.id === id);
    if (index !== -1) {
      this.students[index] = {
        ...this.students[index],
        estado: 'inactivo'
      };
    }
  }

  // ✅ ACTIVAR ESTUDIANTE: Cambiar estado a activo
  activateStudent(id: number): void {
    const index = this.students.findIndex(s => s.id === id);
    if (index !== -1) {
      this.students[index] = {
        ...this.students[index],
        estado: 'activo'
      };
    }
  }

  // ✅ Obtener estudiante por ID
  getStudentById(id: number): Student | undefined {
    return this.students.find(s => s.id === id);
  }

  // ✅ Obtener estadísticas
  getStatistics(): { total: number, active: number, inactive: number } {
    return {
      total: this.students.length,
      active: this.getActiveStudents().length,
      inactive: this.getInactiveStudents().length
    };
  }

  // ✅ Buscar estudiantes
  searchStudents(term: string): Student[] {
    const lowerTerm = term.toLowerCase();
    return this.students.filter(student => 
      student.nombre.toLowerCase().includes(lowerTerm) ||
      student.correo.toLowerCase().includes(lowerTerm)
    );
  }
}