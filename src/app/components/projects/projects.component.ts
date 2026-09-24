import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  protected readonly isProjectModalOpen = signal<boolean>(false);

  readonly features: string[] = [
    'Employee onboarding & offboarding',
    'Timesheets & leave management',
    'Policy management',
    'Support & ticket workflows',
    'Role-based access control',
    'API integrations'
  ];

  openProjectModal() {
    this.isProjectModalOpen.set(true);
  }

  closeProjectModal() {
    this.isProjectModalOpen.set(false);
  }
}
