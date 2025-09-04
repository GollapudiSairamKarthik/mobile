import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { CustomerService, Customer } from '../services/customer.service';
import { alert } from '@nativescript/core';

@Component({
  selector: 'ns-customer-form',
  templateUrl: './customer-form.component.html',
  styleUrls: ['./customer-form.component.css']
})
export class CustomerFormComponent implements OnInit {
  customer: Partial<Customer> = {
    first_name: '',
    last_name: '',
    phone_number: '',
    email: ''
  };
  
  isEditMode = false;
  customerId: string | null = null;
  loading = false;
  saving = false;

  constructor(
    private route: ActivatedRoute,
    private routerExtensions: RouterExtensions,
    private customerService: CustomerService
  ) { }

  ngOnInit() {
    this.customerId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.customerId;
    
    if (this.isEditMode) {
      this.loadCustomer();
    }
  }

  loadCustomer() {
    this.loading = true;
    this.customerService.getCustomer(this.customerId!).subscribe({
      next: (customer: Customer) => {
        this.customer = {
          first_name: customer.first_name,
          last_name: customer.last_name,
          phone_number: customer.phone_number,
          email: customer.email
        };
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading customer:', error);
        alert('Error loading customer details. Please try again.');
        this.loading = false;
      }
    });
  }

  onSave() {
    if (!this.validateForm()) {
      return;
    }

    this.saving = true;
    
    if (this.isEditMode) {
      this.customerService.updateCustomer(this.customerId!, this.customer).subscribe({
        next: () => {
          alert('Customer updated successfully');
          this.routerExtensions.navigate(['/item', this.customerId]);
        },
        error: (error) => {
          console.error('Error updating customer:', error);
          alert('Error updating customer. Please check your input and try again.');
          this.saving = false;
        }
      });
    } else {
      this.customerService.createCustomer(this.customer).subscribe({
        next: (response) => {
          alert('Customer created successfully');
          this.routerExtensions.navigate(['/item', response.customer.id]);
        },
        error: (error) => {
          console.error('Error creating customer:', error);
          alert('Error creating customer. Please check your input and try again.');
          this.saving = false;
        }
      });
    }
  }

  validateForm(): boolean {
    if (!this.customer.first_name?.trim()) {
      alert('First name is required');
      return false;
    }
    
    if (!this.customer.last_name?.trim()) {
      alert('Last name is required');
      return false;
    }
    
    if (!this.customer.phone_number?.trim()) {
      alert('Phone number is required');
      return false;
    }
    
    // Basic phone number validation
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(this.customer.phone_number.replace(/\s/g, ''))) {
      alert('Please enter a valid phone number');
      return false;
    }
    
    // Email validation if provided
    if (this.customer.email && this.customer.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.customer.email)) {
        alert('Please enter a valid email address');
        return false;
      }
    }
    
    return true;
  }

  onCancel() {
    if (this.isEditMode) {
      this.routerExtensions.navigate(['/item', this.customerId]);
    } else {
      this.routerExtensions.navigate(['/items']);
    }
  }
}
