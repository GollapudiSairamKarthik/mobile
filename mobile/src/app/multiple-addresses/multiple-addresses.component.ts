import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { CustomerService } from '../services/customer.service';
import { alert } from '@nativescript/core';

@Component({
  selector: 'ns-multiple-addresses',
  templateUrl: './multiple-addresses.component.html',
  styleUrls: ['./multiple-addresses.component.css']
})
export class MultipleAddressesComponent implements OnInit {
  customers: any[] = [];
  loading = false;
  currentPage = 1;
  totalPages = 1;
  totalCount = 0;
  limit = 10;

  constructor(
    private customerService: CustomerService,
    private routerExtensions: RouterExtensions
  ) { }

  ngOnInit() {
    this.loadCustomersWithMultipleAddresses();
  }

  loadCustomersWithMultipleAddresses() {
    this.loading = true;
    const params = {
      page: this.currentPage,
      limit: this.limit
    };

    this.customerService.getCustomersWithMultipleAddresses(params).subscribe({
      next: (response: any) => {
        this.customers = response.customers;
        this.currentPage = response.pagination.current_page;
        this.totalPages = response.pagination.total_pages;
        this.totalCount = response.pagination.total_count;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading customers with multiple addresses:', error);
        alert('Error loading customers. Please try again.');
        this.loading = false;
      }
    });
  }

  onCustomerTap(customer: any) {
    this.routerExtensions.navigate(['/item', customer.id]);
  }

  onEditAddress(customer: any, address: any) {
    this.routerExtensions.navigate(['/address/edit', address.id], {
      queryParams: { customerId: customer.id }
    });
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadCustomersWithMultipleAddresses();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadCustomersWithMultipleAddresses();
    }
  }

  goBack() {
    this.routerExtensions.back();
  }
}
