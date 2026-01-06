import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-main',
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  banner = {
    title: 'Research Conferences',
    subtitle: 'Join our online events this 2026!',
    cta: 'Early-Bird Registration',
     image: '/banner-city.jpg'
  };


  cities = [
    {
      name: 'Philippines',
      description: 'International research symposium',
      track: 'Technology & Innovation',
      image: '/ph.jpg'
    },
    {
      name: 'Korea',
      description: 'Use of AI and Data Science Conference',
      track: 'Artificial Intelligence',
      image: '/korea.avif'
    },
    {
      name: 'Japan',
      description: 'Advanced Robotics and Engineering Summit',
      track: 'Robotics & Engineering',
      image: '/japan.jpg'
    },
    {
      name: 'China',
      description: 'International Science Research Conference"',
      track: 'Artificial Intelligence & Innovation',
      image: '/china.jpg'
    },

  ];

}

