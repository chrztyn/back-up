import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-partners',
  imports: [CommonModule],
  templateUrl: './partners.html',
  styleUrl: './partners.css',
})
export class Partners {
  partners = [
    {
      company: 'Microsoft',
      logo: '/microsoft.webp',
      sponsorship: 'Platinum',
      website: 'https://www.microsoft.com'
    },
    {
      company: 'Apple, Inc.',
      logo: '/apple.png',
      sponsorship: 'Gold',
      website: 'https://www.apple.com'
    },
    {
      company: 'Amazon',
      logo: '/amazon.png',
      sponsorship: 'Silver',
      website: 'https://www.amazon.com'
    },
    {
      company: 'Google, Inc.',
      logo: '/google.png',
      sponsorship: 'Bronze',
      website: 'https://www.google.com'
    }
  ];

  hasPartners(): boolean {
    return this.partners.length > 0;
  }

}
