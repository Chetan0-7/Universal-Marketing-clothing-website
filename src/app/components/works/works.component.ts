import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ScrollAnimationService } from '../../services/scroll-animation.service';

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './works.component.html',
  styleUrl: './works.component.scss'
})
export class WorksComponent implements AfterViewInit {
  constructor(private scrollAnim: ScrollAnimationService, private router: Router) {}

  works = [
    {
      title: 'School Uniforms',
      subtitle: 'Institutions & Schools',
      description: 'Precision-tailored school uniforms built to last. We deliver consistent quality for entire student bodies—durable, comfortable, and sharp.',
      tag: 'Institutional',
      image: 'work-uniforms.jpg',
      delay: 'delay-2',
      route: '/works/uniforms'
    },
    {
      title: 'Shirt Making',
      subtitle: 'Corporate & Casual',
      description: 'From crisp formal shirts to relaxed casual wear, our shirt-making division offers bespoke fits for every occasion and style preference.',
      tag: 'Custom',
      image: 'work-shirts.jpg',
      delay: 'delay-3',
      route: '/works/shirts'
    },
    {
      title: 'Custom Stitching',
      subtitle: 'Bespoke Garments',
      description: 'Your vision, our craft. Whether it\'s a single piece or a bulk order, we turn your fabric and designs into perfectly stitched garments.',
      tag: 'Bespoke',
      image: 'work-stitching.jpg',
      delay: 'delay-4',
      route: '/works/custom'
    }
  ];

  ngAfterViewInit(): void {
    this.scrollAnim.observe('#works .animate-on-scroll');
  }

  navigate(route: string): void {
    this.router.navigate([route]);
  }
}
