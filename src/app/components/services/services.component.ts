import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  PublicServiceItem,
  PublicServicesService,
} from '../../services/public-services.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent implements OnInit {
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
}
