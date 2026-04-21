import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimationService } from '../../services/scroll-animation.service';

@Component({
  selector: 'app-legacy',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './legacy.component.html',
  styleUrl: './legacy.component.scss'
})
export class LegacyComponent implements AfterViewInit {
  constructor(private scrollAnim: ScrollAnimationService) {}

  cards = [
    {
      icon: '✦',
      title: 'Unmatched Quality',
      description: 'Every fabric we choose undergoes rigorous quality checks. We source only the finest materials that stand the test of time.',
      delay: 'delay-2'
    },
    {
      icon: '◈',
      title: 'Masterful Craftsmanship',
      description: 'Our skilled artisans bring decades of expertise to every stitch, ensuring precision and perfection in every garment.',
      delay: 'delay-3'
    },
    {
      icon: '◉',
      title: 'Earned Trust',
      description: 'Thousands of satisfied clients across institutions and businesses trust Universal Marketing for their clothing needs.',
      delay: 'delay-4'
    },
    {
      icon: '❋',
      title: 'Timeless Style',
      description: 'We blend tradition with modernity to create clothing that is both classic in character and contemporary in appeal.',
      delay: 'delay-5'
    }
  ];

  ngAfterViewInit(): void {
    this.scrollAnim.observe('#legacy .animate-on-scroll');
  }
}
