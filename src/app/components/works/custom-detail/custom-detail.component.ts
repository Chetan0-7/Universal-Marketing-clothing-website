import { Component, AfterViewInit, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ScrollAnimationService } from '../../../services/scroll-animation.service';

@Component({
  selector: 'app-custom-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './custom-detail.component.html',
  styleUrl: './custom-detail.component.scss',
})
export class CustomDetailComponent implements AfterViewInit {
  @HostBinding('class.page-enter') pageEnter = true;

  features = [
    'Any garment type — suits, abayas, kurtas, ethnic wear, and more',
    'Photo or sketch to finished garment — we bring your vision to life',
    'Fabric sourcing assistance and swatching available on request',
    'Precise fitting sessions for bespoke one-of-a-kind pieces',
    'Alteration and restoration services for existing garments',
    'Rush orders available — perfect for events and special occasions',
  ];

  constructor(private router: Router, private scrollAnim: ScrollAnimationService) {}

  ngAfterViewInit(): void {
    setTimeout(() => this.scrollAnim.observe('.animate-on-scroll'), 50);
  }

  goBack(): void {
    this.router.navigate(['/']).then(() => {
      setTimeout(() => {
        document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    });
  }

  goContact(): void {
    this.router.navigate(['/']).then(() => {
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    });
  }
}
