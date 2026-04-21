import { Component, OnInit, OnDestroy, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit, OnDestroy {
  activeSection = signal<string>('about');
  isScrolled = signal<boolean>(false);
  isMenuOpen = signal<boolean>(false);
  isDetailPage = signal<boolean>(false);

  private readonly sections = ['about', 'legacy', 'works', 'contact'];
  private routerSub!: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Track route changes to know if we're on a detail page
    this.routerSub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: any) => {
        const url: string = e.urlAfterRedirects || e.url;
        this.isDetailPage.set(url.startsWith('/works/'));
        if (!this.isDetailPage()) {
          // Back on home — re-sync active section after DOM settles
          setTimeout(() => this.updateActiveSection(), 200);
        } else {
          this.activeSection.set('works');
        }
      });

    // Check current URL on init
    const currentUrl = this.router.url;
    this.isDetailPage.set(currentUrl.startsWith('/works/'));
    if (this.isDetailPage()) {
      this.activeSection.set('works');
    } else {
      this.updateActiveSection();
    }
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 40);
    if (!this.isDetailPage()) {
      this.updateActiveSection();
    }
  }

  private updateActiveSection(): void {
    const scrollPos = window.scrollY + 100;
    for (const id of this.sections) {
      const el = document.getElementById(id);
      if (el) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollPos >= top && scrollPos < bottom) {
          this.activeSection.set(id);
          break;
        }
      }
    }
  }

  scrollTo(id: string): void {
    this.isMenuOpen.set(false);
    if (this.isDetailPage()) {
      // Navigate to home first, then scroll
      this.router.navigate(['/']).then(() => {
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  goHome(): void {
    this.router.navigate(['/']);
    this.isMenuOpen.set(false);
  }

  toggleMenu(): void {
    this.isMenuOpen.update(v => !v);
  }
}
