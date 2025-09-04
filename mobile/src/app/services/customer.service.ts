import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Customer {
  id: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  email?: string;
  created_at: string;
  updated_at: string;
  addresses?: Address[];
  address_count?: number;
  address_status?: string;
}

export interface Address {
  id: string;
  customer_id: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  pin_code: string;
  address_type: string;
  is_primary: boolean;
  created_at: string;
  updated_at: string;
}

export interface CustomerResponse {
  customers: Customer[];
  pagination: {
    current_page: number;
    total_pages: number;
    total_count: number;
    limit: number;
  };
}

export interface AddressResponse {
  addresses: Address[];
  pagination?: {
    current_page: number;
    total_pages: number;
    total_count: number;
    limit: number;
  };
  count?: number;
  status?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private baseUrl = 'http://localhost:3002/api';

  constructor(private http: HttpClient) { }

  // Customer CRUD operations
  getCustomers(params?: any): Observable<CustomerResponse> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined && params[key] !== '') {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }
    return this.http.get<CustomerResponse>(`${this.baseUrl}/customers`, { params: httpParams });
  }

  getCustomer(id: string): Observable<Customer> {
    return this.http.get<Customer>(`${this.baseUrl}/customers/${id}`);
  }

  createCustomer(customer: Partial<Customer>): Observable<any> {
    return this.http.post(`${this.baseUrl}/customers`, customer);
  }

  updateCustomer(id: string, customer: Partial<Customer>): Observable<any> {
    return this.http.put(`${this.baseUrl}/customers/${id}`, customer);
  }

  deleteCustomer(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/customers/${id}`);
  }

  // Address operations
  getCustomerAddresses(customerId: string): Observable<AddressResponse> {
    return this.http.get<AddressResponse>(`${this.baseUrl}/addresses/customer/${customerId}`);
  }

  getCustomersWithMultipleAddresses(params?: any): Observable<any> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== null && params[key] !== undefined && params[key] !== '') {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }
    return this.http.get(`${this.baseUrl}/addresses/multiple`, { params: httpParams });
  }

  searchAddresses(params: any): Observable<AddressResponse> {
    let httpParams = new HttpParams();
    Object.keys(params).forEach(key => {
      if (params[key] !== null && params[key] !== undefined && params[key] !== '') {
        httpParams = httpParams.set(key, params[key]);
      }
    });
    return this.http.get<AddressResponse>(`${this.baseUrl}/addresses/search`, { params: httpParams });
  }

  createAddress(address: Partial<Address>): Observable<any> {
    return this.http.post(`${this.baseUrl}/addresses`, address);
  }

  updateAddress(id: string, address: Partial<Address>): Observable<any> {
    return this.http.put(`${this.baseUrl}/addresses/${id}`, address);
  }

  deleteAddress(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/addresses/${id}`);
  }
}
