import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ShopOwner {
  id: number | null;
  ownerName: string;
  shopName: string;
  email: string;
  phoneNumber: string;
  address: string;
  gstNumber: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class ShopOwnerService {
  private http = inject(HttpClient);
  private API = 'http://localhost:8080/api/shopowners';

  createShopOwner(owner: ShopOwner): Observable<ShopOwner> {
    return this.http.post<ShopOwner>(this.API, owner);
  }

  getAllShopOwners(): Observable<ShopOwner[]> {
    return this.http.get<ShopOwner[]>(this.API);
  }

  updateShopOwner(owner: ShopOwner): Observable<ShopOwner> {
    return this.http.put<ShopOwner>(`${this.API}/${owner.id}`, owner);
  }

  deleteShopOwner(id: number): Observable<string> {
    return this.http.delete(`${this.API}/${id}`, { responseType: 'text' });
  }
}