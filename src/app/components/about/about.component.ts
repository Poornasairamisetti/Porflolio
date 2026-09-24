import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly checklistItems: string[] = [
    'Angular + .NET full-stack development',
    'API integration & CRUD operations',
    'Database design & relationships',
    'Client requirement flow design',
    'Employee onboarding & offboarding',
    'Enterprise HR application experience'
  ];
}
