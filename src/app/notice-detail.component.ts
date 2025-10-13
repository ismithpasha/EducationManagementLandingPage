import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { NoticeService, Notice } from './notice.service';
import { App } from './app';

@Component({
  standalone: true,
  selector: 'app-notice-detail',
  imports: [CommonModule, RouterModule],
  template: `
  <div class="container py-5" *ngIf="notice(); else notFoundTpl">
    <div class="mb-4">
      <a class="text-decoration-none" [routerLink]="['/']" (click)="scrollBack($event)">{{ t('notices.back') }}</a>
    </div>
    <div class="card shadow-soft border-0 mb-4">
      <div class="card-body p-4">
        <div class="d-flex flex-wrap justify-content-between align-items-start mb-3">
          <div>
            <h1 class="h3 mb-2">{{ titleText() }}</h1>
            <div class="d-flex gap-3 small text-muted">
              <span>{{ t('notices.dateLabel') }}: {{ notice()?.date }}</span>
              <span class="badge text-white" [ngClass]="notice()?.type">{{ t('notices.type.' + notice()?.type) }}</span>
            </div>
          </div>
        </div>
        <p class="lead mb-4" [innerText]="summaryText()"></p>
        <div *ngIf="bodyText()" class="mb-4" [innerText]="bodyText()"></div>
        <a class="btn btn-sm btn-islamic" [routerLink]="['/']" (click)="scrollBack($event)">{{ t('notices.back') }}</a>
      </div>
    </div>

    <div *ngIf="related().length" class="mt-5">
      <h5 class="mb-3">{{ t('notices.related') }}</h5>
      <div class="row g-3">
        <div class="col-md-4" *ngFor="let r of related()">
          <div class="feature-card notice-card h-100 p-3 d-flex flex-column">
            <div class="d-flex justify-content-between mb-2">
              <small class="text-muted">{{ r.date }}</small>
              <span class="badge small text-white" [ngClass]="r.type">{{ t('notices.type.' + r.type) }}</span>
            </div>
            <h6 class="mb-2" [innerText]="lang()==='bn' ? r.title.bn : r.title.en"></h6>
            <p class="text-muted small flex-grow-1" [innerText]="lang()==='bn' ? r.summary.bn : r.summary.en"></p>
            <a class="text-success small mt-auto text-decoration-none" [routerLink]="['/notice', r.id]">{{ t('notices.readMore') }} →</a>
          </div>
        </div>
      </div>
    </div>
  </div>
  <ng-template #notFoundTpl>
    <div class="container py-5 text-center">
      <p class="lead mb-4">{{ t('notices.notFound') }}</p>
      <a class="btn btn-islamic" [routerLink]="['/']" (click)="scrollBack($event)">{{ t('notices.back') }}</a>
    </div>
  </ng-template>
  `
})
export class NoticeDetailComponent {
  private route = inject(ActivatedRoute);
  private noticeService = inject(NoticeService);
  private router = inject(Router);
  // Reuse translation & lang logic by accessing App prototype via global instance would be complex; replicate minimal logic:
  protected readonly lang = signal<'bn' | 'en'>('bn');

  // You could sync with root state via window or a shared service; simplified assumption root is Bengali first.
  constructor() {
    // Attempt to read current language from a global attribute if set later.
    const htmlLang = document.documentElement.getAttribute('data-lang');
    if (htmlLang === 'en') this.lang.set('en');
  }

  readonly noticeId = computed(() => Number(this.route.snapshot.paramMap.get('id')));
  readonly notice = computed<Notice | undefined>(() => this.noticeService.getById(this.noticeId()));
  readonly related = computed<Notice[]>(() => this.noticeService.getRelated(this.noticeId()));

  t(key: string): string {
    // Access translations from root App (quick reuse) – we could refactor into shared service later
    const appTranslations: any = (App as any).ɵcmp?.decls ? undefined : undefined; // placeholder; using inline fallback
    // For now replicate keys via a lightweight map injection isn't trivial; better to call a global function if exposed.
    // Temporary fallback: rely on window.__translations if we expose later. For now, just reuse minimal keys already in App by querying a hidden method would require refactor.
    // Simpler: Pull from a slim subset (will degrade gracefully if missing)
    // We'll hack by selecting a data attribute set by root later if needed. For now rely on duplicated map is overkill.
    // So we route the translation through a global function if present
    if ((window as any).appTranslate) return (window as any).appTranslate(key, this.lang());
    return key;
  }

  langToggle(l: 'bn' | 'en') { this.lang.set(l); }

  titleText = computed(() => this.lang()==='bn' ? this.notice()?.title.bn : this.notice()?.title.en);
  summaryText = computed(() => this.lang()==='bn' ? this.notice()?.summary.bn : this.notice()?.summary.en);
  bodyText = computed(() => this.lang()==='bn' ? this.notice()?.body?.bn : this.notice()?.body?.en);

  scrollBack(event: Event) {
    // Navigate back to notices section after a slight delay
    setTimeout(() => {
      const el = document.getElementById('notices');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }
}
