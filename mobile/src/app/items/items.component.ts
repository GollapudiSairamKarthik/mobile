import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { CustomerService, Customer, CustomerResponse } from '../services/customer.service';
import { alert, confirm } from '@nativescript/core';

@Component({
  selector: 'ns-items',
  templateUrl: './items.component.html',
  styleUrls: ['./items.component.css']
})
export class ItemsComponent implements OnInit {
  customers: Customer[] = [];
  loading = false;
  searchText = '';
  currentPage = 1;
  totalPages = 1;
  totalCount = 0;
  limit = 10;
  
  // Filter options
  cityFilter = '';
  stateFilter = '';
  pinCodeFilter = '';
  sortBy = 'created_at';
  sortOrder = 'DESC';

  constructor(
    private customerService: CustomerService,
    private routerExtensions: RouterExtensions
  ) { }

  ngOnInit() {
    this.loadCustomers();
  }

  loadCustomers() {
    this.loading = true;
    const params = {
      page: this.currentPage,
      limit: this.limit,
      search: this.searchText,
      city: this.cityFilter,
      state: this.stateFilter,
      pin_code: this.pinCodeFilter,
      sort_by: this.sortBy,
      sort_order: this.sortOrder
    };

    this.customerService.getCustomers(params).subscribe({
      next: (response: CustomerResponse) => {
        this.customers = response.customers;
        this.currentPage = response.pagination.current_page;
        this.totalPages = response.pagination.total_pages;
        this.totalCount = response.pagination.total_count;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading customers:', error);
        alert('Error loading customers. Please try again.');
        this.loading = false;
      }
    });
  }

  onSearch() {
    this.currentPage = 1;
    this.loadCustomers();
  }

  clearFilters() {
    this.searchText = '';
    this.cityFilter = '';
    this.stateFilter = '';
    this.pinCodeFilter = '';
    this.currentPage = 1;
    this.loadCustomers();
  }

  onCustomerTap(customer: Customer) {
    this.routerExtensions.navigate(['/item', customer.id]);
  }

  onEditCustomer(customer: Customer) {
    this.routerExtensions.navigate(['/customer/edit', customer.id]);
  }

  onDeleteCustomer(customer: Customer) {
    confirm({
      title: 'Delete Customer',
      message: `Are you sure you want to delete ${customer.first_name} ${customer.last_name}?`,
      okButtonText: 'Delete',
      cancelButtonText: 'Cancel'
    }).then(result => {
      if (result) {
        this.customerService.deleteCustomer(customer.id).subscribe({
          next: () => {
            alert('Customer deleted successfully');
            this.loadCustomers();
          },
          error: (error) => {
            console.error('Error deleting customer:', error);
            alert('Error deleting customer. Please try again.');
          }
        });
      }
    });
  }

  onCreateCustomer() {
    this.routerExtensions.navigate(['/customer/create']);
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadCustomers();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadCustomers();
    }
  }

  changeSortOrder() {
    this.sortOrder = this.sortOrder === 'ASC' ? 'DESC' : 'ASC';
    this.loadCustomers();
  }
}
