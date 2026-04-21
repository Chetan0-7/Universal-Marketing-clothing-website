import { Component, AfterViewInit, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ScrollAnimationService } from '../../../services/scroll-animation.service';

@Component({
  selector: 'app-uniforms-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './uniforms-detail.component.html',
  styleUrl: './uniforms-detail.component.scss',
})
export class UniformsDetailComponent implements AfterViewInit {
  @HostBinding('class.page-enter') pageEnter = true;

  features = [
    'Precision-tailored for consistent sizing across entire student bodies',
    'Durable, high-GSM fabrics that withstand daily wear and frequent washing',
    'Available in custom school colors, logos, and embroidery',
    'Bulk order discounts for institutions of any size',
    'Strict quality control — every piece inspected before delivery',
    'Fast turnaround times for new academic year deadlines',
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
