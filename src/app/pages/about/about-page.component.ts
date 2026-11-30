import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WHY_PTERIS } from '../../data/why-pteris';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { PublicContentService, PublicCoworker } from '../../services/public-content.service';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [CommonModule, PageHeroComponent],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
})
export class AboutPageComponent implements OnInit {
  private readonly contentApi = inject(PublicContentService);
  readonly coworkers = signal<PublicCoworker[]>([]);

  ngOnInit(): void {
    this.contentApi.getCoworkers().subscribe({
      next: (coworkers) => this.coworkers.set(coworkers),
    });
  }
  features = WHY_PTERIS;

  stats = [
    { value: '15+', label: 'წელი გამოცდილება' },
    { value: '500+', label: 'დასრულებული პროექტი' },
    { value: '200+', label: 'კმაყოფილი კლიენტი' },
    { value: '50+', label: 'მცენარის სახეობა' },
  ];

  timeline = [
    {
      year: '2014',
      title: 'საკოლექციო ორანჟერეა',
      description:
        'დაარსდა სივრცე, სადაც 200-ზე მეტი იშვიათი ტროპიკული მცენარეა თავმოყრილი. აქ პრაქტიკაში შევისწავლეთ იმპორტირებული მცენარეების ინდივიდუალური მოვლის მეთოდები, რათა თქვენამდე მხოლოდ გამოცდილებით დადასტურებული ცოდნა მოგვეტანა.',
    },
    {
      year: '2022',
      title: 'ციფრული სივრცე',
      description:
        'შეიქმნა პტერისის ფეისბუქ და ინსტაგრამ გვერდები, სადაც დღემდე ვუზიარებთ მომხმარებლებს მცენარეთა მოვლის სასარგებლო რჩევებსა და კონსულტაციებს.',
    },
    {
      year: '2023',
      title: 'პირველი კონტრაქტი და შოურუმი',
      description:
        'ავიღეთ პირველი ყოველთვიური მოვლის ობიექტი და გავხსენით ეზოს მცენარეების შოურუმი კონსულტაციებითა და რეალიზაციით, რომელიც პირადი ტრაგიკული მიზეზის გამო დაიხურა.',
    },
    {
      year: '2024',
      title: 'ოთახის მცენარეების შოურუმი',
      description:
        'ბოხუას ქუჩაზე გავხსენით სივრცე, სადაც დაგხვდებათ ოთახის მცენარეები, სასუქები, მიკროეკოსისტემები ქილებში და სხვა.',
    },
    {
      year: '2026',
      title: 'ზრდა და ახალი შოურუმი',
      description:
        'ვუვლით 28-ზე მეტი კომპანიისა და კერძო მომხმარებლის სივრცეს (ბაღებს, რესტორნებს, ოფისებს), ვქმნით გამწვანების პროექტებს და მალე ვხსნით ეზოს მცენარეების ახალ შოურუმს მისაქციელში.',
    },
  ];

  values = [
    {
      icon: 'sustainability',
      title: 'მდგრადობა',
      description:
        'ვმუშაობთ ეკოლოგიურად სუფთა მასალებით და ვუწყობთ ხელს ბიომრავალფეროვნების შენარჩუნებას.',
    },
    {
      icon: 'innovation',
      title: 'ინოვაცია',
      description:
        'ვიყენებთ თანამედროვე ტექნოლოგიებს მცენარეთა მოვლისა და მონიტორინგისთვის.',
    },
    {
      icon: 'quality',
      title: 'ხარისხი',
      description:
        'არ ვაკეთებთ კომპრომისს ხარისხზე — ყოველი დეტალი გააზრებულია და ყურადღებით შესრულებული.',
    },
  ];
}
