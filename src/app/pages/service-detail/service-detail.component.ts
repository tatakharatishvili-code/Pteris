import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import {
    PublicServiceItem,
    PublicServicesService,
} from '../../services/public-services.service';
import { WHY_PTERIS } from '../../data/why-pteris';

const FALLBACK_IMAGE = '/assets/gvimra.jpg';

@Component({
    selector: 'app-service-detail',
    standalone: true,
    imports: [CommonModule, RouterLink, PageHeroComponent],
    templateUrl: './service-detail.component.html',
    styleUrl: './service-detail.component.scss',
})
export class ServiceDetailComponent implements OnInit {
    private readonly route = inject(ActivatedRoute);
    private readonly servicesApi = inject(PublicServicesService);
    private readonly destroyRef = inject(DestroyRef);

    readonly whyPteris = WHY_PTERIS;
    readonly fallbackImage = FALLBACK_IMAGE;

    readonly service = signal<PublicServiceItem | null>(null);
    readonly serviceNumber = signal(1);
    readonly totalServices = signal(1);
    readonly paragraphs = signal<string[]>([]);
    readonly otherServices = signal<PublicServiceItem[]>([]);
    readonly loading = signal(true);
    readonly error = signal<string | null>(null);

    ngOnInit(): void {
        this.route.paramMap
            .pipe(
                map((params) => params.get('slug') ?? ''),
                switchMap((id) => {
                    this.loading.set(true);
                    this.error.set(null);
                    return forkJoin({
                        service: this.servicesApi.getById(id).pipe(catchError(() => of(null))),
                        all: this.servicesApi.getAll().pipe(catchError(() => of([] as PublicServiceItem[]))),
                    }).pipe(map((result) => ({ id, ...result })));
                }),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe(({ id, service, all }) => {
                if (!service) {
                    this.service.set(null);
                    this.error.set('სერვისი ვერ მოიძებნა');
                } else {
                    this.service.set({ ...service, features: service.features ?? [] });
                    this.paragraphs.set(this.toParagraphs(service.longDescription || service.shortDescription));
                    const index = all.findIndex((s) => s._id === id);
                    this.serviceNumber.set(index >= 0 ? index + 1 : 1);
                    this.totalServices.set(Math.max(all.length, 1));
                    this.otherServices.set(all.filter((s) => s._id !== id).slice(0, 3));
                }
                this.loading.set(false);
                window.scrollTo({ top: 0 });
            });
    }

    pad(n: number): string {
        return n < 10 ? `0${n}` : `${n}`;
    }

    onImageError(event: Event): void {
        const img = event.target as HTMLImageElement;
        if (!img.src.endsWith(FALLBACK_IMAGE)) {
            img.src = FALLBACK_IMAGE;
        }
    }

    private toParagraphs(text: string): string[] {
        return (text ?? '')
            .split(/\n+/)
            .map((p) => p.trim())
            .filter(Boolean);
    }
}
