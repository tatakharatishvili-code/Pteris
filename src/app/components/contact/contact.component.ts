import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  contactInfo = [
    { icon: 'location', label: 'ინტერიერის მცენარეთა მაღაზია/შოურუმი', value: 'თბილისი, დიღომი, ბოხუას ქუჩა 4' },
    { icon: 'location', label: 'ეზოს მცენარეების შოურუმი', value: 'მისაქციელი' },
    { icon: 'phone', label: 'ტელეფონი', value: '+995 595 618 618' },
    { icon: 'email', label: 'ელ-ფოსტა', value: 'info@pteris.ge' },
    { icon: 'hours', label: 'სამუშაო საათები', value: 'ორშ-შაბ: 10:00 - 19:00' },
  ];
}
