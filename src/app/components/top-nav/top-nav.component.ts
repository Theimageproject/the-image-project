// src/app/components/top-nav/top-nav.component.ts
import {
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  Inject,
  DOCUMENT,
  ChangeDetectionStrategy
} from '@angular/core';

import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';

interface NavLink {
  label: string;
  path?: string;
  href?: string;
  scrollTarget?: string;
}

@Component({
    selector: 'app-top-nav',
    templateUrl: './top-nav.component.html',
    styleUrls: ['./top-nav.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TopNavComponent {
  @ViewChild('menuToggle') private menuToggle?: ElementRef<HTMLButtonElement>;

  isScrolled = false;
  isMobileOpen = false;

  private readonly homeNavLinks: NavLink[] = [
    { label: 'About', href: '/#about-brand' },
    { label: 'Founder', href: '/#founder' },
    { label: 'Services', path: '/services/' },
    { label: 'Stories', path: '/stories/' },
    { label: 'Contact', href: '#cta', scrollTarget: 'cta' },
  ];

  private readonly pageNavLinks: NavLink[] = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services/' },
    { label: 'Stories', path: '/stories/' },
    { label: 'Contact', href: '#cta', scrollTarget: 'cta' },
  ];

  private readonly enquireNavLinks = this.pageNavLinks.filter(link => link.scrollTarget !== 'cta');

  constructor(
    private readonly router: Router,
    @Inject(DOCUMENT) private readonly document: Document,
    private readonly title: Title,
  ) { }

  get isServicePage(): boolean {
    return this.router.routerState.snapshot.root.firstChild?.data['servicePage'] === true;
  }

  get navLinks(): NavLink[] {
    if (this.isServicePage) return [];
    const currentPath = this.router.url.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    if (currentPath === '/enquire') return this.enquireNavLinks;
    return currentPath === '/' ? this.homeNavLinks : this.pageNavLinks;
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 40;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    // Close mobile menu when clicking outside
    const target = event.target as HTMLElement;
    if (this.isMobileOpen && !target.closest('.navbar') && !target.closest('.mobile-menu')) {
      this.isMobileOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  dismissMobileMenu(): void {
    if (!this.isMobileOpen) return;
    this.closeMobileMenu();
    this.menuToggle?.nativeElement.focus();
  }

  closeMobileMenu(): void {
    this.isMobileOpen = false;
  }

  toggleMobileMenu(): void {
    this.isMobileOpen = !this.isMobileOpen;
  }

  scrollToTarget(event: MouseEvent, targetId?: string): void {
    if (!targetId) return;

    event.preventDefault();
    this.title.setTitle('Contact');
    this.document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
