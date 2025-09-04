import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';

import { HomeComponent } from './home/home.component';
import { ItemsComponent } from './items/items.component';
import { ItemDetailComponent } from './item-detail/item-detail.component';
import { CustomerFormComponent } from './customer-form/customer-form.component';
import { AddressFormComponent } from './address-form/address-form.component';
import { MultipleAddressesComponent } from './multiple-addresses/multiple-addresses.component';
import { AddressSearchComponent } from './address-search/address-search.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'items', component: ItemsComponent },
  { path: 'item/:id', component: ItemDetailComponent },
  { path: 'customer/create', component: CustomerFormComponent },
  { path: 'customer/edit/:id', component: CustomerFormComponent },
  { path: 'address/create/:customerId', component: AddressFormComponent },
  { path: 'address/edit/:addressId', component: AddressFormComponent },
  { path: 'multiple-addresses', component: MultipleAddressesComponent },
  { path: 'address-search', component: AddressSearchComponent }
];

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule]
})
export class AppRoutingModule { }
