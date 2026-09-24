import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly isDarkMode = signal<boolean>(true);
  protected readonly isResumeModalOpen = signal<boolean>(false);

  ngOnInit() {
    this.updateBodyTheme();
  }

  toggleTheme() {
    this.isDarkMode.set(!this.isDarkMode());
    this.updateBodyTheme();
  }

  private updateBodyTheme() {
    if (this.isDarkMode()) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }

  openResumeModal() {
    this.isResumeModalOpen.set(true);
  }

  closeResumeModal() {
    this.isResumeModalOpen.set(false);
  }

  onComponentActivate(component: any) {
    if (component && component.resumeRequested) {
      component.resumeRequested.subscribe(() => {
        this.openResumeModal();
      });
    }
  }
}
