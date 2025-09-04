import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { CustomerService, Address, Customer } from '../services/customer.service';
import { alert } from '@nativescript/core';

@Component({
  selector: 'ns-address-form',
  templateUrl: './address-form.component.html',
  styleUrls: ['./address-form.component.css']
})
export class AddressFormComponent implements OnInit {
  address: Partial<Address> = {
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    pin_code: '',
    address_type: 'home',
    is_primary: false
  };
  
  customer: Customer | null = null;
  isEditMode = false;
  addressId: string | null = null;
  customerId: string | null = null;
  loading = false;
  saving = false;
  
  addressTypes = [
    { value: 'home', display: 'Home' },
    { value: 'work', display: 'Work' },
    { value: 'billing', display: 'Billing' },
    { value: 'shipping', display: 'Shipping' }
  ];

  constructor(
    private route: ActivatedRoute,
    private routerExtensions: RouterExtensions,
    private customerService: CustomerService
  ) { }

  ngOnInit() {
    this.addressId = this.route.snapshot.params['addressId'];
    this.customerId = this.route.snapshot.params['customerId'] || this.route.snapshot.queryParams['customerId'];
    this.isEditMode = !!this.addressId;
    
    if (this.isEditMode) {
      this.loadAddress();
    } else if (this.customerId) {
      this.address.customer_id = this.customerId;
      this.loadCustomer();
    }
  }

  loadCustomer() {
    if (!this.customerId) return;
    
    this.loading = true;
    this.customerService.getCustomer(this.customerId).subscribe({
      next: (customer: Customer) => {
        this.customer = customer;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading customer:', error);
        alert('Error loading customer details.');
        this.loading = false;
      }
    });
  }

  loadAddress() {
    if (!this.addressId) return;
    
    this.loading = true;
    // We need to get the address through customer details since there's no direct address endpoint
    this.customerService.getCustomer(this.customerId!).subscribe({
      next: (customer: Customer) => {
        this.customer = customer;
        const foundAddress = customer.addresses?.find(addr => addr.id === this.addressId);
        if (foundAddress) {
          this.address = {
            customer_id: foundAddress.customer_id,
            address_line1: foundAddress.address_line1,
            address_line2: foundAddress.address_line2,
            city: foundAddress.city,
            state: foundAddress.state,
            pin_code: foundAddress.pin_code,
            address_type: foundAddress.address_type,
            is_primary: foundAddress.is_primary
          };
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading address:', error);
        alert('Error loading address details.');
        this.loading = false;
      }
    });
  }

  getSelectedTypeIndex(): number {
    return this.addressTypes.findIndex(type => type.value === this.address.address_type);
  }

  onAddressTypeChange(event: any) {
    const selectedIndex = event.value;
    this.address.address_type = this.addressTypes[selectedIndex].value;
  }

  onSave() {
    if (!this.validateForm()) {
      return;
    }

    this.saving = true;
    
    if (this.isEditMode) {
      this.customerService.updateAddress(this.addressId!, this.address).subscribe({
        next: () => {
          alert('Address updated successfully');
          this.routerExtensions.navigate(['/item', this.customerId]);
        },
        error: (error) => {
          console.error('Error updating address:', error);
          alert('Error updating address. Please check your input and try again.');
          this.saving = false;
        }
      });
    } else {
      this.customerService.createAddress(this.address).subscribe({
        next: () => {
          alert('Address created successfully');
          this.routerExtensions.navigate(['/item', this.customerId]);
        },
        error: (error) => {
          console.error('Error creating address:', error);
          alert('Error creating address. Please check your input and try again.');
          this.saving = false;
        }
      });
    }
  }

  validateForm(): boolean {
    if (!this.address.address_line1?.trim()) {
      alert('Address line 1 is required');
      return false;
    }
    
    if (!this.address.city?.trim()) {
      alert('City is required');
      return false;
    }
    
    if (!this.address.state?.trim()) {
      alert('State is required');
      return false;
    }
    
    if (!this.address.pin_code?.trim()) {
      alert('Pin code is required');
      return false;
    }
    
    // Pin code validation (basic)
    const pinCodeRegex = /^\d{6}$/;
    if (!pinCodeRegex.test(this.address.pin_code.trim())) {
      alert('Please enter a valid 6-digit pin code');
      return false;
    }
    
    return true;
  }

  onCancel() {
    this.routerExtensions.navigate(['/item', this.customerId]);
  }
}
