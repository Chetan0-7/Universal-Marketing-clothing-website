import { Component, AfterViewInit } from '@angular/core';
import { AboutComponent } from '../about/about.component';
import { LegacyComponent } from '../legacy/legacy.component';
import { WorksComponent } from '../works/works.component';
import { ContactComponent } from '../contact/contact.component';
import { ScrollAnimationService } from '../../services/scroll-animation.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AboutComponent, LegacyComponent, WorksComponent, ContactComponent],
  template: `
    <main>
      <app-about></app-about>
      <app-legacy></app-legacy>
      <app-works></app-works>
      <app-contact></app-contact>
    </main>
  `,
})
export class HomeComponent implements AfterViewInit {
  constructor(private scrollAnim: ScrollAnimationService) {}

  ngAfterViewInit(): void {
    // Re-initialize scroll animations when home loads
    setTimeout(() => {
      this.scrollAnim.observe('.animate-on-scroll');
    }, 50);
  }
}
