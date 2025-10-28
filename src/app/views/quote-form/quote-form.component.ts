import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quote-form',
  templateUrl: './quote-form.component.html',
  styleUrls: ['./quote-form.component.scss']
})
export class QuoteFormComponent {
  formData = {
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    mobilePhone: '',
    email: '',
    homeOwnership: ''
  };

  constructor(private router: Router) {}

  onSubmit() {
    console.log('Form submitted:', this.formData);
    // Navegar a la página de confirmación
    this.router.navigate(['/confirmation']);
  }
}
