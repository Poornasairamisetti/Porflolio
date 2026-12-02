import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ProjectCard {
  name: string;
  type: string;
  description: string;
  contribution: string;
  technologies: string[];
}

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
    'Employee self-service',
    'Onboarding workflows',
    'Leave & timesheet management',
    'Approval workflows',
    'Role-based access control',
    'REST API integration'
  ];

  readonly additionalProjects: ProjectCard[] = [
    {
      name: 'Swiss Castle',
      type: 'E-commerce · Online bakery',
      description: 'An online bakery experience for product browsing, cake customisation, ordering, and customer management.',
      contribution: 'Led front-end development, worked with stakeholders on requirements, and focused on usability and performance.',
      technologies: ['WooCommerce', 'Responsive web design']
    },
    {
      name: 'AECCAR',
      type: 'Cloud data conversion',
      description: 'An application supporting Oracle Fusion Cloud data conversion and migration visibility.',
      contribution: 'Collaborated with Oracle and cross-functional teams, supported knowledge transfer, fixed bugs, and helped deploy across Dev, QA, and Production.',
      technologies: ['Oracle Fusion Cloud', 'Data migration', 'CI/CD']
    },
    {
      name: 'Rewind Play',
      type: 'Personal project · Event management',
      description: 'An event management platform for registrations, schedules, and participant information.',
      contribution: 'Built Angular and .NET Web API workflows with CRUD operations and validation; dashboards are planned as a future enhancement.',
      technologies: ['Angular', '.NET Web APIs']
    },
    {
      name: 'Responsive WordPress Website',
      type: 'Website development',
      description: 'A responsive WordPress website hosted on GoDaddy.',
      contribution: 'Engaged with the client to understand requirements, developed the responsive WordPress website, and deployed it on GoDaddy.',
      technologies: ['WordPress', 'GoDaddy']
    }
  ];

  openProjectModal() {
    this.isProjectModalOpen.set(true);
  }

  closeProjectModal() {
    this.isProjectModalOpen.set(false);
  }
}
