import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { CustomerService, AddressResponse } from '../services/customer.service';
import { alert } from '@nativescript/core';

@Component({
  selector: 'ns-address-search',
  templateUrl: './address-search.component.html',
  styleUrls: ['./address-search.component.css']
})
export class AddressSearchComponent implements OnInit {
  addresses: any[] = [];
  loading = false;
  currentPage = 1;
  totalPages = 1;
  totalCount = 0;
  limit = 10;
  
  // Search filters
  cityFilter = '';
  stateFilter = '';
  pinCodeFilter = '';

  constructor(
    private customerService: CustomerService,
    private routerExtensions: RouterExtensions
  ) { }

  ngOnInit() {
    // Component starts empty, user must search
  }

  onSearch() {
    if (!this.cityFilter && !this.stateFilter && !this.pinCodeFilter) {
      alert('Please enter at least one search criteria (city, state, or pin code)');
      return;
    }

    this.currentPage = 1;
    this.searchAddresses();
  }

  searchAddresses() {
    this.loading = true;
    const params = {
      city: this.cityFilter,
      state: this.stateFilter,
      pin_code: this.pinCodeFilter,
      page: this.currentPage,
      limit: this.limit
    };

    this.customerService.searchAddresses(params).subscribe({
      next: (response: AddressResponse) => {
        this.addresses = response.addresses;
        if (response.pagination) {
          this.currentPage = response.pagination.current_page;
          this.totalPages = response.pagination.total_pages;
          this.totalCount = response.pagination.total_count;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error searching addresses:', error);
        alert('Error searching addresses. Please try again.');
        this.loading = false;
      }
    });
  }

  clearFilters() {
    this.cityFilter = '';
    this.stateFilter = '';
    this.pinCodeFilter = '';
    this.addresses = [];
    this.currentPage = 1;
    this.totalPages = 1;
    this.totalCount = 0;
  }

  onCustomerTap(address: any) {
    this.routerExtensions.navigate(['/item', address.customer_id]);
  }

  onEditAddress(address: any) {
    this.routerExtensions.navigate(['/address/edit', address.id], {
      queryParams: { customerId: address.customer_id }
    });
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.searchAddresses();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.searchAddresses();
    }
  }

  goBack() {
    this.routerExtensions.back();
  }
}
