import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QuoteFormComponent } from './views/quote-form/quote-form.component';
import { ConfirmationComponent } from './views/confirmation/confirmation.component';

const routes: Routes = [
  {
    path: '',
    component: QuoteFormComponent
  },
  {
    path: 'confirmation',
    component: ConfirmationComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
