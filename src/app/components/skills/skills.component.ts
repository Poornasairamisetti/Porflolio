import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  iconBgClass: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  protected readonly activeSkillCategory = signal<string>('all');

  readonly skillCategories: SkillCategory[] = [
    {
      id: 'frontend',
      name: 'Frontend',
      icon: 'A',
      iconBgClass: 'badge-angular',
      skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'PrimeNG', 'ng-bootstrap', 'RxJS', 'Storyblok']
    },
    {
      id: 'backend',
      name: 'Backend',
      icon: '.NET',
      iconBgClass: 'badge-dotnet',
      skills: ['C#', '.NET', 'ASP.NET Core', 'REST APIs', 'Owin']
    },
    {
      id: 'database',
      name: 'Database',
      icon: 'DB',
      iconBgClass: 'badge-db',
      skills: ['PostgreSQL', 'MySQL', 'SQL Server']
    },
    {
      id: 'devops',
      name: 'Tools & DevOps',
      icon: '🛠️',
      iconBgClass: 'badge-devops',
      skills: ['Git', 'GitHub', 'Postman', 'Azure', 'CI/CD', 'Jira', 'Agile']
    },
    {
      id: 'other',
      name: 'Other',
      icon: '📂',
      iconBgClass: 'badge-other',
      skills: ['WPF', 'PowerShell', 'Python', 'WordPress', 'GoDaddy']
    }
  ];

  filterSkills(categoryId: string) {
    this.activeSkillCategory.set(categoryId);
  }

  getFilteredSkillCategories(): SkillCategory[] {
    const filter = this.activeSkillCategory();
    if (filter === 'all') return this.skillCategories;
    return this.skillCategories.filter(c => c.id === filter);
  }
}
