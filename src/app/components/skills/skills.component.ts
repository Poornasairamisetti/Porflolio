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
      skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'RxJS', 'React.js']
    },
    {
      id: 'backend',
      name: 'Backend',
      icon: '.NET',
      iconBgClass: 'badge-dotnet',
      skills: ['C#', '.NET Core', 'RESTful APIs', 'Java', 'Spring Boot', 'Node.js']
    },
    {
      id: 'database',
      name: 'Database',
      icon: 'DB',
      iconBgClass: 'badge-db',
      skills: ['PostgreSQL', 'MySQL']
    },
    {
      id: 'devops',
      name: 'Tools & DevOps',
      icon: '🛠️',
      iconBgClass: 'badge-devops',
      skills: ['Git', 'Postman', 'CI/CD']
    },
    {
      id: 'other',
      name: 'Other',
      icon: '📂',
      iconBgClass: 'badge-other',
      skills: ['WordPress', 'GoDaddy']
    },
    {
      id: 'delivery',
      name: 'Product & Delivery',
      icon: '↗',
      iconBgClass: 'badge-other',
      skills: [
        'Requirements analysis',
        'Technical research',
        'UX/UI design',
        'Client engagement',
        'Application development',
        'Web development',
        'Debugging',
        'Support ticket handling'
      ]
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
