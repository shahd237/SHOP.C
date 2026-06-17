import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  form = { name: '', email: '', subject: 'Order issue', message: '' };
  submitted = false;

  onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted = true;
    this.form = { name: '', email: '', subject: 'Order issue', message: '' };
    setTimeout(() => (this.submitted = false), 4000);
  }
}
