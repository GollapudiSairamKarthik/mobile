import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { CustomerService, Customer, Address } from '../services/customer.service';
import { alert, confirm } from '@nativescript/core';

@Component({
  selector: 'ns-item-detail',
  templateUrl: './item-detail.component.html',
  styleUrls: ['./item-detail.component.css']
})
export class ItemDetailComponent implements OnInit {
  customer: Customer | null = null;
  loading = false;
  customerId: string;

  constructor(
    private route: ActivatedRoute,
    private routerExtensions: RouterExtensions,
    private customerService: CustomerService
  ) { }

  ngOnInit() {
    this.customerId = this.route.snapshot.params['id'];
    this.loadCustomer();
  }

  loadCustomer() {
    this.loading = true;
    this.customerService.getCustomer(this.customerId).subscribe({
      next: (customer: Customer) => {
        this.customer = customer;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading customer:', error);
        alert('Error loading customer details. Please try again.');
        this.loading = false;
      }
    });
  }

  onEditCustomer() {
    this.routerExtensions.navigate(['/customer/edit', this.customerId]);
  }

  onAddAddress() {
    this.routerExtensions.navigate(['/address/create', this.customerId]);
  }

  onEditAddress(address: Address) {
    this.routerExtensions.navigate(['/address/edit', address.id]);
  }

  onDeleteAddress(address: Address) {
    confirm({
      title: 'Delete Address',
      message: 'Are you sure you want to delete this address?',
      okButtonText: 'Delete',
      cancelButtonText: 'Cancel'
    }).then(result => {
      if (result) {
        this.customerService.deleteAddress(address.id).subscribe({
          next: () => {
            alert('Address deleted successfully');
            this.loadCustomer();
          },
          error: (error) => {
            console.error('Error deleting address:', error);
            alert('Error deleting address. Please try again.');
          }
        });
      }
    });
  }

  onDeleteCustomer() {
    confirm({
      title: 'Delete Customer',
      message: `Are you sure you want to delete ${this.customer?.first_name} ${this.customer?.last_name}? This will also delete all associated addresses.`,
      okButtonText: 'Delete',
      cancelButtonText: 'Cancel'
    }).then(result => {
      if (result) {
        this.customerService.deleteCustomer(this.customerId).subscribe({
          next: () => {
            alert('Customer deleted successfully');
            this.routerExtensions.navigate(['/items']);
          },
          error: (error) => {
            console.error('Error deleting customer:', error);
            alert('Error deleting customer. Please try again.');
          }
        });
      }
    });
  }

  goBack() {
    this.routerExtensions.back();
  }
}
