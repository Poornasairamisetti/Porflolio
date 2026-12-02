import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ExperienceItem {
  role: string;
  period: string;
  company: string;
  location: string;
  status: string;
  highlights: string[];
}

export interface EducationItem {
  qualification: string;
  institution: string;
  year: string;
  result: string;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  readonly experiences: ExperienceItem[] = [
    {
      role: 'Senior Software Engineer',
      period: 'Apr 2026 – Nov 2026',
      company: 'SNAD Developers Private Limited',
      location: 'Hyderabad, India',
      status: 'Full-time',
      highlights: [
        'Analysed requirements and collaborated across teams to deliver HR and recruitment workflows.',
        'Built reusable Angular components and integrated REST APIs, validations, and role-based access.',
        'Debugged issues across Development, QA, UAT, and Production; supported CI/CD and deployments.',
        'Improved application performance and supported reliable releases.'
      ]
    },
    {
      role: 'Software Engineer',
      period: 'Aug 2025 – Apr 2026',
      company: 'SNAD Developers Private Limited',
      location: 'Hyderabad, India',
      status: 'Full-time',
      highlights: [
        'Developed product features and resolved support tickets across Angular, HTML, MySQL, and .NET.',
        'Worked with clients and teammates to clarify needs, deliver changes, and debug reported issues.'
      ]
    },
    {
      role: 'Junior Software Engineer',
      period: 'Nov 2023 – Aug 2025',
      company: 'SNAD Developers Private Limited',
      location: 'Hyderabad, India',
      status: 'Full-time',
      highlights: [
        'Contributed to application development, performance improvements, and code quality.',
        'Resume-reported outcomes: 15% performance improvement, 20% shorter development cycles, and 25% higher code quality and reliability.'
      ]
    },
    {
      role: 'Software Engineer Trainee',
      period: 'Jul 2022 – Nov 2023',
      company: 'SNAD Developers Private Limited',
      location: 'Hyderabad, India',
      status: 'Trainee',
      highlights: [
        'Built software engineering foundations through application development and debugging.',
        'Resume-reported outcomes: 15% performance improvement, 20% faster delivery timelines, and 30% fewer bugs.'
      ]
    }
  ];

  readonly education: EducationItem = {
    qualification: 'B.Tech / B.E. in Electronics and Communication Engineering',
    institution: 'Lingaya’s Institute of Management and Technology, Vijayawada',
    year: '2022',
    result: '7/10'
  };

  readonly workflowSteps = [
    { step: '01', title: 'Discover', subtitle: 'Analyse the need', icon: '01', class: 'angular' },
    { step: '02', title: 'Research', subtitle: 'Explore options', icon: '02', class: 'api' },
    { step: '03', title: 'Design & build', subtitle: 'Create the solution', icon: '03', class: 'dotnet' },
    { step: '04', title: 'Validate', subtitle: 'Test and debug', icon: '04', class: 'db' },
    { step: '05', title: 'Support', subtitle: 'Improve over time', icon: '05', class: 'api' }
  ];

  readonly workflowPillars = [
    { title: 'Requirement ownership', icon: '⌕' },
    { title: 'Usable, thoughtful design', icon: '✳' },
    { title: 'Full-stack delivery', icon: '⚡' },
    { title: 'Production support', icon: '↻' }
  ];
}
