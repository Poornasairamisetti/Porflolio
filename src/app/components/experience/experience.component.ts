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
      period: 'Apr 2026 – Present',
      company: 'SNAD Developers',
      location: 'Hyderabad, India',
      status: 'Current Role',
      highlights: [
        'Lead architectural design and development of enterprise HR & workflow platforms using Angular 18+ and .NET Core.',
        'Optimize API endpoints & SQL queries, reducing application response latency by 35%.',
        'Mentor junior developers, conduct code reviews, and drive agile CI/CD pipelines on Azure.'
      ]
    },
    {
      role: 'Software Engineer',
      period: 'Aug 2025 – Apr 2026',
      company: 'SNAD Developers',
      location: 'Hyderabad, India',
      status: 'Full-time',
      highlights: [
        'Engineered dynamic Angular micro-frontends with PrimeNG, RxJS, and Storyblok CMS integration.',
        'Built secure RESTful APIs in C# .NET with role-based authorization (RBAC) & OAuth2/JWT authentication.',
        'Implemented database schemas, migrations, and index optimizations across PostgreSQL & SQL Server.'
      ]
    },
    {
      role: 'Junior Software Engineer',
      period: 'Nov 2023 – Aug 2025',
      company: 'SNAD Developers',
      location: 'Hyderabad, India',
      status: 'Full-time',
      highlights: [
        'Developed CRUD modules for employee onboarding, leave tracking, and document management.',
        'Integrated third-party REST services, Postman API testing, and backend error handling.',
        'Participated in daily standups, sprint planning, and GitHub pull request workflows.'
      ]
    },
    {
      role: 'Intern / Trainee',
      period: 'Jul 2022 – Sep 2022',
      company: 'SNAD Developers',
      location: 'Hyderabad, India',
      status: 'Internship',
      highlights: [
        'Gained hands-on proficiency in Angular UI fundamentals, C# programming, and relational database concepts.',
        'Built internal utility tools and prototype web pages for HR workflow automation.'
      ]
    }
  ];

  readonly workflowSteps = [
    { step: '01', title: 'Angular', subtitle: '(Frontend)', icon: 'A', class: 'angular' },
    { step: '02', title: 'REST APIs', subtitle: '(Middleware)', icon: '☁️', class: 'api' },
    { step: '03', title: '.NET', subtitle: '(Backend)', icon: '.NET', class: 'dotnet' },
    { step: '04', title: 'Database', subtitle: '(Storage)', icon: '🗄️', class: 'db' }
  ];

  readonly workflowPillars = [
    { title: 'Business Logic', icon: '💼' },
    { title: 'Security & Auth', icon: '🛡️' },
    { title: 'Scalable Architecture', icon: '⚡' },
    { title: 'Enterprise HR Solutions', icon: '🏢' }
  ];
}
