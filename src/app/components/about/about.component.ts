import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  features = [
    {
      icon: 'chat',
      title: 'გულწრფელი კომუნიკაცია',
      description:
        'მომხმარებელთან ყოველთვის გვაქვს პირდაპირი, გამჭვირვალე და გულწრფელი ურთიერთობა პროცესის ნებისმიერ ეტაპზე.',
    },
    {
      icon: 'heart',
      title: 'ინდივიდუალური მიდგომა',
      description:
        'ჩვენი მთავარი პრიორიტეტი კმაყოფილი დამკვეთია, ამიტომ მაქსიმალურად ვითვალისწინებთ თქვენს სურვილებსა და არსებულ ბიუჯეტს.',
    },
    {
      icon: 'leaf',
      title: 'პროფესიონალური ზრუნვა',
      description:
        'ჩვენთვის უმნიშვნელოვანესია იდეალურად მოვლილი გარემო — სამუშაოს დაგეგმვისას ზუსტად ვითვალისწინებთ თითოეული მცენარის ტიპსა და სპეციფიკას.',
    },
    {
      icon: 'shield',
      title: 'ვადები და ხარისხი',
      description:
        'გარანტიას გაძლევთ შესრულებული სამუშაოს უმაღლეს ხარისხსა და წინასწარ შეთანხმებული ვადების ზუსტ დაცვაზე.',
    },
  ];
}
