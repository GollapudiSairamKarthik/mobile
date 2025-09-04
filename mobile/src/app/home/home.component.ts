import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';

@Component({
  selector: 'ns-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  constructor(private routerExtensions: RouterExtensions) { }

  navigateToCustomers() {
    this.routerExtensions.navigate(['/items']);
  }

  navigateToCreateCustomer() {
    this.routerExtensions.navigate(['/customer/create']);
  }

  navigateToMultipleAddresses() {
    this.routerExtensions.navigate(['/multiple-addresses']);
  }

  navigateToAddressSearch() {
    this.routerExtensions.navigate(['/address-search']);
  }
}
