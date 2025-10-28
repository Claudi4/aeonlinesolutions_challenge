import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface InsurancePlan {
  name: string;
  description: string;
  price: number;
  period: string;
  buttonText: string;
  buttonClass: string;
  hasDetails: boolean;
}

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.scss']
})
export class ConfirmationComponent {
  userCount: number = 2;
  vehicleCount: number = 0;
  
  contactDetails = {
    name: 'Jhon Doe',
    id: '(?) Edit',
    phone: '(10/01',
    email: 'jhoe@test.com'
  };

  drivers = [
    {
      name: '(10/01',
      email: 'jhoe@test.com'
    }
  ];

  vehicles = [
    {
      year: '2017 Acura',
      edit: '(?) Edit',
      vin: 'JL4 DYNAMIC'
    }
  ];

  insurancePlans: InsurancePlan[] = [
    {
      name: 'Select Coverage',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting;',
      price: 129,
      period: 'mo',
      buttonText: 'Speak with Rep',
      buttonClass: 'btn-speak',
      hasDetails: false
    },
    {
      name: 'See Plan Details',
      description: '',
      price: 144.33,
      period: 'mo',
      buttonText: 'Buy Online',
      buttonClass: 'btn-buy',
      hasDetails: true
    },
    {
      name: 'See Plan Details',
      description: '',
      price: 159.13,
      period: 'mo',
      buttonText: 'Buy with Agent',
      buttonClass: 'btn-agent',
      hasDetails: true
    },
    {
      name: 'See Plan Details',
      description: '',
      price: 44.33,
      period: 'mo',
      buttonText: 'Buy Online',
      buttonClass: 'btn-buy',
      hasDetails: true
    }
  ];

  competitorPlans: InsurancePlan[] = [
    {
      name: '',
      description: '',
      price: 0,
      period: '',
      buttonText: 'View Rate',
      buttonClass: 'btn-view',
      hasDetails: false
    },
    {
      name: '',
      description: '',
      price: 0,
      period: '',
      buttonText: 'View Rate',
      buttonClass: 'btn-view',
      hasDetails: false
    },
    {
      name: '',
      description: '',
      price: 0,
      period: '',
      buttonText: 'View Rate',
      buttonClass: 'btn-view',
      hasDetails: false
    },
    {
      name: '',
      description: '',
      price: 0,
      period: '',
      buttonText: 'View Rate',
      buttonClass: 'btn-view',
      hasDetails: false
    }
  ];

  constructor(private router: Router) {}

  startOver() {
    this.router.navigate(['/']);
  }

  toggleDetails(section: string) {
    console.log('Toggle details for:', section);
  }
}
