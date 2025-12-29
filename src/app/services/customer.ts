import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Customers } from '../models/customer.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Customer {
  private api = "http://localhost:3000/api/customers";

  constructor(  private http: HttpClient){
  
  }


  get(): Observable<Customers[]> {
    return this.http.get<Customers[]>(this.api);
  }

    getById(id : string) :Observable<Customers> {
    return this.http.get<Customers>(this.api  +  '/' + id);
  }

    post(customer:Customers):Observable<Customers>  {
    return this.http.post<Customers>(this.api, customer);
  }

    put(id: string, customer:Customers):Observable<Customers>  {
    return this.http.put<Customers>(this.api+'/'+id,customer);
  }

      delete(id: string): Observable<any> {
    return this.http.delete<any>(`${this.api}/${id}`);
  }
}
