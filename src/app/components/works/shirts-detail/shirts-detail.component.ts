import { Component, AfterViewInit, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ScrollAnimationService } from '../../../services/scroll-animation.service';

@Component({
  selector: 'app-shirts-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shirts-detail.component.html',
  styleUrl: './shirts-detail.component.scss',
})
export class ShirtsDetailComponent implements AfterViewInit {
  @HostBinding('class.page-enter') pageEnter = true;

  features = [
    'Bespoke measurements — every shirt cut to your exact proportions',
    'Wide fabric selection: Egyptian cotton, linen, poplin, and premium blends',
    'Formal, business-casual, and relaxed lifestyle styles available',
    'Collar, cuff, and placket customization for a personalized touch',
    'Monogramming and logo embroidery for corporate orders',
    'Single pieces to large bulk orders — same quality, always',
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
