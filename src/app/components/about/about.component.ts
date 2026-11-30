import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WHY_PTERIS } from '../../data/why-pteris';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  features = WHY_PTERIS;
}
