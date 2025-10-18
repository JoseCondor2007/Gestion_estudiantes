import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
  studentForm: FormGroup;
  
  students: Student[] = [];
  showForm = false;
  isEditMode = false;
  isSubmitting = false;
  selectedStudent: Student | null = null;
  
  // ✅ CONTADOR PARA IDs SECUENCIALES
  private nextId = 1;

  constructor(private fb: FormBuilder) {
    this.studentForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      telefono: [''],
      estado: ['activo']
    });
  }

  ngOnInit() {
    // Datos de ejemplo con IDs secuenciales
    this.students = [
      { id: 1, nombre: 'María García', correo: 'maria@email.com', telefono: '123-456-7890', estado: 'activo' },
      { id: 2, nombre: 'Carlos López', correo: 'carlos@email.com', telefono: '098-765-4321', estado: 'activo' }
    ];
    
    // ✅ INICIALIZAR EL CONTADOR CON EL MÁXIMO ID + 1
    this.initializeNextId();
  }

  // ✅ MÉTODO PARA INICIALIZAR EL CONTADOR
  private initializeNextId(): void {
    if (this.students.length > 0) {
      const maxId = Math.max(...this.students.map(s => s.id!));
      this.nextId = maxId + 1;
    } else {
      this.nextId = 1;
    }
  }

  get nombre() { return this.studentForm.get('nombre'); }
  get correo() { return this.studentForm.get('correo'); }
  get telefono() { return this.studentForm.get('telefono'); }
  get estado() { return this.studentForm.get('estado'); }
  get totalStudents() { return this.students.length; }

  onNewStudent(): void {
    this.showForm = true;
    this.isEditMode = false;
    this.selectedStudent = null;
    this.studentForm.reset({ estado: 'activo' });
  }

  onEditStudent(student: Student): void {
    this.showForm = true;
    this.isEditMode = true;
    this.selectedStudent = student;
    
    this.studentForm.patchValue({
      nombre: student.nombre,
      correo: student.correo,
      telefono: student.telefono || '',
      estado: student.estado
    });
  }

  onSaveStudent(): void {
    if (this.isSubmitting || this.studentForm.invalid) {
      this.marcarControlesComoTouched();
      return;
    }

    this.isSubmitting = true;

    const studentData: Omit<Student, 'id'> = {
      ...this.studentForm.value
    } as Omit<Student, 'id'>;

    setTimeout(() => {
      if (this.isEditMode && this.selectedStudent) {
        const index = this.students.findIndex(s => s.id === this.selectedStudent!.id);
        this.students[index] = { ...this.selectedStudent, ...studentData };
        alert('✅ Estudiante actualizado correctamente');
      } else {
        const newStudent: Student = {
          id: this.nextId,  // ✅ ID SECUENCIAL
          ...studentData
        };
        this.students.push(newStudent);
        this.nextId++;  // ✅ INCREMENTAR CONTADOR
        alert('✅ Estudiante creado correctamente');
      }

      this.isSubmitting = false;
      this.showForm = false;
      this.studentForm.reset({ estado: 'activo' });
    }, 500);
  }

  // ✅ ELIMINACIÓN LÓGICA (SOLO CAMBIA EL ESTADO)
  onDeleteStudent(studentId: number): void {
    if (confirm('¿Estás seguro de que quieres desactivar este estudiante?\nEl estudiante se marcará como inactivo.')) {
      const studentIndex = this.students.findIndex(s => s.id === studentId);
      if (studentIndex !== -1) {
        this.students[studentIndex].estado = 'inactivo';
        alert('✅ Estudiante desactivado correctamente (ahora está inactivo)');
      }
    }
  }

  onCancelForm(): void {
    this.showForm = false;
    this.isEditMode = false;
    this.selectedStudent = null;
    this.studentForm.reset({ estado: 'activo' });
  }

  // ✅ MÉTODO PARA VER ESTUDIANTES INACTIVOS
  viewInactiveStudents(): void {
    const inactiveStudents = this.students.filter(s => s.estado === 'inactivo');
    if (inactiveStudents.length > 0) {
      alert(`📋 Estudiantes Inactivos: ${inactiveStudents.length}\n\n` +
            inactiveStudents.map(s => `• ${s.nombre} (ID: ${s.id})`).join('\n'));
    } else {
      alert('No hay estudiantes inactivos');
    }
  }

  // ✅ MÉTODO PARA REACTIVAR ESTUDIANTES
  onActivateStudent(studentId: number): void {
    const studentIndex = this.students.findIndex(s => s.id === studentId);
    if (studentIndex !== -1) {
      this.students[studentIndex].estado = 'activo';
      alert('✅ Estudiante reactivado correctamente');
    }
  }

  // ✅ GETTER PARA ESTUDIANTES ACTIVOS (solo muestra activos)
  get activeStudents(): Student[] {
    return this.students.filter(s => s.estado === 'activo');
  }

  private marcarControlesComoTouched(): void {
    Object.keys(this.studentForm.controls).forEach(key => {
      this.studentForm.get(key)?.markAsTouched();
    });
  }
}