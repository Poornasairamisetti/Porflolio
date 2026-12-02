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
    'Requirements analysis and workflow discovery',
    'Technical research and solution evaluation',
    'Website and application experience design',
    'Angular, .NET and API development',
    'Client engagement and clear delivery updates',
    'Support tickets, debugging and ongoing improvements'
  ];
}
