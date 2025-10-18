import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { ReactiveFormsModule } from '@angular/forms';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent, 
        StudentListComponent,
        ReactiveFormsModule
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance as AppComponent; // ✅ CAST EXPLÍCITO
    expect(app).toBeTruthy();
  });

  it(`should have the 'gestion-estudiantes' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance as AppComponent; // ✅ CAST EXPLÍCITO
    expect(app.title).toEqual('gestion-estudiantes');
  });

  it('should render main title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    
    const titleElement = compiled.querySelector('h1');
    expect(titleElement?.textContent).toContain('Gestión de Estudiantes');
  });

  it('should contain student-list component', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    
    const studentListElement = compiled.querySelector('app-student-list');
    expect(studentListElement).toBeTruthy();
  });
});