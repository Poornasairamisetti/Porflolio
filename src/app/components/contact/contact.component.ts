import { Component, signal } from '@angular/core';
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
  protected readonly emailCopied = signal<boolean>(false);
  protected readonly formSubmitted = signal<boolean>(false);

  protected contactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  copyEmail() {
    navigator.clipboard.writeText('ramisetti.poornasai@gmail.com');
    this.emailCopied.set(true);
    setTimeout(() => this.emailCopied.set(false), 3000);
  }

  submitContactForm() {
    if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
      return;
    }
    const subject = encodeURIComponent(this.contactForm.subject || `Portfolio enquiry from ${this.contactForm.name}`);
    const body = encodeURIComponent(
      `Name: ${this.contactForm.name}\nEmail: ${this.contactForm.email}\n\n${this.contactForm.message}`
    );
    window.location.href = `mailto:ramisetti.poornasai@gmail.com?subject=${subject}&body=${body}`;
    this.formSubmitted.set(true);
  }
}
