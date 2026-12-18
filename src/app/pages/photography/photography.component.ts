import { Component, computed, HostListener, inject, OnDestroy, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Photo, photographyGallery } from './photography.data';

export interface FlatPhoto {
  photo: Photo;
  sectionTitle: string;
}

@Component({
  selector: 'app-photography',
  imports: [],
  templateUrl: './photography.component.html',
  styleUrl: './photography.component.scss',
})
export class PhotographyComponent implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  readonly gallery = photographyGallery;

  /** All photos across sections in display order — the lightbox walks this list. */
  readonly flatPhotos: FlatPhoto[] = photographyGallery.sections.flatMap(section =>
    section.photos.map(photo => ({ photo, sectionTitle: section.title })),
  );

  readonly activeIndex = signal<number | null>(null);
  readonly slideDir = signal<'left' | 'right' | null>(null);
  readonly isAnimating = signal(false);

  readonly current = computed<FlatPhoto | null>(() => {
    const i = this.activeIndex();
    return i === null ? null : (this.flatPhotos[i] ?? null);
  });
  readonly hasPrev = computed(() => (this.activeIndex() ?? 0) > 0);
  readonly hasNext = computed(() => {
    const i = this.activeIndex();
    return i !== null && i < this.flatPhotos.length - 1;
  });
  readonly counter = computed(() => {
    const i = this.activeIndex();
    return i === null ? '' : `${i + 1} / ${this.flatPhotos.length}`;
  });

  private touchStartX = 0;
  private touchStartY = 0;

  photoSrc(photo: Photo): string {
    return '/photos/' + photo.file;
  }

  open(photo: Photo): void {
    const index = this.flatPhotos.findIndex(item => item.photo === photo);
    if (index < 0) return;
    this.activeIndex.set(index);
    this.lockScroll(true);
  }

  close(): void {
    this.activeIndex.set(null);
    this.slideDir.set(null);
    this.isAnimating.set(false);
    this.lockScroll(false);
  }

  next(): void {
    if (!this.hasNext() || this.isAnimating()) return;
    this.animate('left', () => this.activeIndex.update(i => (i ?? 0) + 1));
  }

  prev(): void {
    if (!this.hasPrev() || this.isAnimating()) return;
    this.animate('right', () => this.activeIndex.update(i => (i ?? 0) - 1));
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(e: KeyboardEvent): void {
    if (this.activeIndex() === null) return;
    switch (e.key) {
      case 'ArrowRight':
        this.next();
        break;
      case 'ArrowLeft':
        this.prev();
        break;
      case 'Escape':
        this.close();
        break;
    }
  }

  onOverlayClick(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('lightbox-overlay')) {
      this.close();
    }
  }

  onTouchStart(e: TouchEvent): void {
    this.touchStartX = e.touches[0].clientX;
    this.touchStartY = e.touches[0].clientY;
  }

  onTouchEnd(e: TouchEvent): void {
    const dx = e.changedTouches[0].clientX - this.touchStartX;
    const dy = e.changedTouches[0].clientY - this.touchStartY;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    dx < 0 ? this.next() : this.prev();
  }

  ngOnDestroy(): void {
    this.lockScroll(false);
  }

  private animate(dir: 'left' | 'right', update: () => void): void {
    this.isAnimating.set(true);
    this.slideDir.set(dir);
    setTimeout(() => {
      update();
      this.slideDir.set(null);
      this.isAnimating.set(false);
    }, 250);
  }

  private lockScroll(lock: boolean): void {
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = lock ? 'hidden' : '';
    }
  }
}
