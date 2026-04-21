import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ScrollAnimationService } from '../../services/scroll-animation.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent implements AfterViewInit {
  contactForm: FormGroup;
  submitted = false;
  success = false;
  loading = false;
  errorMessage: string | null = null;

  // Replace with your Formspree endpoint
  // Get your form ID from https://formspree.io/
  private readonly formspreeEndpoint = 'https://formspree.io/f/movyvqjv';

  constructor(
    private fb: FormBuilder,
    private scrollAnim: ScrollAnimationService,
    private http: HttpClient,
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  ngAfterViewInit(): void {
    this.scrollAnim.observe('#contact .animate-on-scroll');
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = null;

    if (this.contactForm.valid) {
      this.loading = true;

      const formData = {
        name: this.contactForm.get('name')?.value,
        email: this.contactForm.get('email')?.value,
        message: this.contactForm.get('message')?.value,
      };

      this.http.post(this.formspreeEndpoint, formData).subscribe({
        next: (response: any) => {
          console.log('Message sent successfully:', response);
          this.success = true;
          this.contactForm.reset();
          this.submitted = false;
          this.loading = false;
        },
        error: (error: any) => {
          console.error('Error sending message:', error);
          this.errorMessage = 'Failed to send message. Please try again.';
          this.loading = false;
        },
      });
    }
  }
}
