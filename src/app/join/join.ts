import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-join',
  imports: [FormsModule],
  templateUrl: './join.html',
  styleUrl: './join.css',
})
export class Join {

  firstName: string = '';
  lastName: string = '';
  email: string = '';
  institution: string = '';

  join() {
    alert(' Thank you for joining our mailing list!');
  }
}
