import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentListComponent } from './components/student-list/student-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, StudentListComponent],
  template: `
    <div class="app-container">
      <h1>🎓 Gestión de Estudiantes</h1>
      <app-student-list></app-student-list>
    </div>
  `
})
export class AppComponent {
  title = 'gestion-estudiantes';
}