import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  formData = {
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    mobilePhone: '',
    email: '',
    homeOwnership: ''
  };

  onSubmit() {
    console.log('Form submitted:', this.formData);
    // Aquí puedes agregar la lógica para enviar el formulario
  }
}
