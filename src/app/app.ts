import { Component, signal, ViewEncapsulation } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { ShopOwnerService, ShopOwner } from './shopowner';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  encapsulation: ViewEncapsulation.None
})
export class App {
  protected readonly title = signal('shopownerservice');

  //  List
  shopOwnerDetails: ShopOwner[] = [];

  //  Register / Update object
  shopOwnerToUpdate: ShopOwner = {
    id: null,
    ownerName: '',
    shopName: '',
    email: '',
    phoneNumber: '',
    address: '',
    gstNumber: '',
    password: ''
  };

  constructor(private shopOwnerService: ShopOwnerService) {
    this.getShopOwnerDetails();
  }

  //  Register
  register(form: NgForm) {
    this.shopOwnerService.createShopOwner(form.value).subscribe(() => {
      form.resetForm();
      this.getShopOwnerDetails();
    });
  }

  //  Get all
  getShopOwnerDetails() {
    this.shopOwnerService.getAllShopOwners().subscribe(data => {
      this.shopOwnerDetails = data;
    });
  }

  //  Edit
  edit(owner: ShopOwner) {
    this.shopOwnerToUpdate = { ...owner };
  }

  //  Update
  updateShopOwner() {
    this.shopOwnerService.updateShopOwner(this.shopOwnerToUpdate).subscribe(() => {
      this.resetForm();
      this.getShopOwnerDetails();
    });
  }

  //  Delete
  deleteShopOwner(owner: ShopOwner) {
    if (!owner.id) return;

    this.shopOwnerService.deleteShopOwner(owner.id).subscribe(() => {
      this.getShopOwnerDetails();
    });
  }

  //  Reset
  resetForm() {
    this.shopOwnerToUpdate = {
      id: null,
      ownerName: '',
      shopName: '',
      email: '',
      phoneNumber: '',
      address: '',
      gstNumber: '',
      password: ''
    };
  }
}
