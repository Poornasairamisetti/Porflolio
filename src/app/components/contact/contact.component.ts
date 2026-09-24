import { Component, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  resumeRequested = output<void>();

  protected readonly emailCopied = signal<boolean>(false);
  protected readonly formSubmitted = signal<boolean>(false);
  protected readonly formLoading = signal<boolean>(false);

  protected contactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  copyEmail() {
    navigator.clipboard.writeText('poornasairamisetti@gmail.com');
    this.emailCopied.set(true);
    setTimeout(() => this.emailCopied.set(false), 3000);
  }

  openResumeModal() {
    this.resumeRequested.emit();
  }

  submitContactForm() {
    if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
      return;
    }
    this.formLoading.set(true);
    setTimeout(() => {
      this.formLoading.set(false);
      this.formSubmitted.set(true);
      this.contactForm = { name: '', email: '', subject: '', message: '' };
      setTimeout(() => this.formSubmitted.set(false), 5000);
    }, 1000);
  }
}
