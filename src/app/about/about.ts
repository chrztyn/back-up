import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  showMore: boolean = false;
  message: string = '';

  onLearnMore() {
    this.message = 'Thanks for your interest! Learn more content coming soon.';
  }


  getFreeGift() {
    alert(' You have successfully requested a free gift!');
  }
}

