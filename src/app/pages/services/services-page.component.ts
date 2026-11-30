import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import {
  PublicServiceItem,
  PublicServicesService,
} from '../../services/public-services.service';

export type { PublicServiceItem };

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeroComponent],
  templateUrl: './services-page.component.html',
  styleUrl: './services-page.component.scss',
})
export class ServicesPageComponent implements OnInit {
  private readonly servicesApi = inject(PublicServicesService);

  readonly services = signal<PublicServiceItem[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.servicesApi.getAll().subscribe({
      next: (services) => {
        this.services.set(
          services.map((service) => ({ ...service, features: service.features ?? [] }))
        );
        this.loading.set(false);
      },
      error: () => {
        this.error.set('სერვისების ჩატვირთვა ვერ მოხერხდა');
        this.loading.set(false);
      },
    });
  }

  trackById(_: number, service: PublicServiceItem): string {
    return service._id;
  }
}
