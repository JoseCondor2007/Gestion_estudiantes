import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentListComponent } from './student-list.component';
import { StudentService } from '../../services/student.service';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { Student } from '../../models/student.model';

describe('StudentListComponent', () => {
  let component: StudentListComponent;
  let fixture: ComponentFixture<StudentListComponent>;
  let studentService: StudentService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentListComponent, ReactiveFormsModule],
      providers: [StudentService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentListComponent);
    component = fixture.componentInstance;
    studentService = TestBed.inject(StudentService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with active students', () => {
    const activeStudents = studentService.getActiveStudents();
    expect(component.students.length).toBe(activeStudents.length);
  });

  it('should add new student', () => {
    const initialCount = component.students.length;
    
    component.studentForm.patchValue({
      nombre: 'Nuevo Estudiante',
      correo: 'nuevo@email.com',
      telefono: '123-456-7890',
      estado: 'activo'
    });

    component.onSaveStudent();
    
    // Verificar que se agregó un estudiante
    expect(component.students.length).toBe(initialCount + 1);
  });

  it('should not add student with invalid form', () => {
    const initialCount = component.students.length;
    
    // Formulario vacío (inválido)
    component.onSaveStudent();
    
    expect(component.students.length).toBe(initialCount);
  });

  it('should switch to edit mode', () => {
    const student: Student = {
      id: 1,
      nombre: 'Test Student',
      correo: 'test@email.com',
      estado: 'activo'
    };

    component.onEditStudent(student);

    expect(component.isEditMode).toBeTrue();
    expect(component.showForm).toBeTrue();
    expect(component.selectedStudent).toBe(student);
    expect(component.studentForm.get('nombre')?.value).toBe(student.nombre);
  });
});