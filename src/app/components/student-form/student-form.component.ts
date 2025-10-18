import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Student } from '../../models/student.model'; // ✅ Ruta corregida
import { StudentService } from '../../services/student.service'; // ✅ Ruta corregida
import { CommonModule } from '@angular/common'; 
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-form.component.html', // ✅ Ruta relativa correcta
  styleUrls: ['./student-form.component.css'],
  providers: [StudentService] // ✅ Proveer el servicio
})
export class StudentFormComponent implements OnChanges, OnInit {
  @Input() studentToEdit: Student | null = null;
  @Output() studentSaved = new EventEmitter<void>();
  @Output() cancelForm = new EventEmitter<void>();

  studentForm: FormGroup;
  
  isEditMode = false;
  isSubmitting = false;

  constructor(
    private studentService: StudentService,
    private fb: FormBuilder
  ) {
    this.studentForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      telefono: [''],
      estado: ['activo']
    });
  }

  // ✅ GETTERS PARA LOS CONTROLES
  get nombre() { return this.studentForm.get('nombre'); }
  get correo() { return this.studentForm.get('correo'); }
  get telefono() { return this.studentForm.get('telefono'); }
  get estado() { return this.studentForm.get('estado'); }

  ngOnInit(): void {
    console.log('📝 StudentFormComponent inicializado');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['studentToEdit'] && changes['studentToEdit'].currentValue !== changes['studentToEdit'].previousValue) {
      this.handleStudentToEditChange(changes['studentToEdit'].currentValue);
    }
  }

  private handleStudentToEditChange(currentStudent: Student | null): void {
    if (currentStudent) {
      this.loadStudentForEditing(currentStudent);
    } else {
      this.resetToCreateMode();
    }
  }

  private loadStudentForEditing(student: Student): void {
    this.isEditMode = true;
    this.studentForm.patchValue({
      nombre: student.nombre,
      correo: student.correo,
      telefono: student.telefono || '',
      estado: student.estado
    });
  }

  private resetToCreateMode(): void {
    this.isEditMode = false;
    this.resetForm();
  }

  saveStudent(): void {
    if (this.isSubmitting) {
      return;
    }

    this.markAllFieldsAsTouched();

    if (this.studentForm.invalid) {
      alert('Por favor complete todos los campos requeridos correctamente');
      return;
    }

    this.isSubmitting = true;

    setTimeout(() => {
      const studentData: Student = { ...this.studentForm.value };

      if (this.isEditMode && this.studentToEdit) {
        studentData.id = this.studentToEdit.id;
        this.studentService.updateStudent(studentData);
        this.handleSuccess('✅ Estudiante actualizado exitosamente');
      } else {
        this.studentService.addStudent(studentData);
        this.handleSuccess('✅ Estudiante creado exitosamente');
      }
    }, 500);
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.studentForm.controls).forEach(key => {
      this.studentForm.get(key)?.markAsTouched();
    });
  }

  private handleSuccess(message: string): void {
    alert(message);
    this.studentSaved.emit();
    this.resetForm();
    this.isSubmitting = false;
  }

  onCancel(): void {
    this.cancelForm.emit();
    this.resetForm();
  }

  resetForm(): void {
    this.studentForm.reset({
      nombre: '',
      correo: '',
      telefono: '',
      estado: 'activo'
    });
    this.isEditMode = false;
    this.isSubmitting = false;
  }
}