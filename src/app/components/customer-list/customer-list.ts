import { Component, inject, OnInit } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { RouterLink, RouterModule } from "@angular/router";
import { Customer } from '../../services/customer';
import { Customers } from '../../models/customer.model';
import { CommonModule } from '@angular/common';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-customer-list',
  imports: [MatButtonModule, MatIconModule, RouterLink, RouterModule, CommonModule],
  templateUrl: './customer-list.html',
  styleUrls: ['./customer-list.css'],
})
export class CustomerList implements OnInit {

  //inject the customer service

private customerService = inject(Customer);
//customer list 
customers!: Customers[]
ngOnInit(): void {
 this.initData();
}

initData(): void{
   this.customerService.get().subscribe(
    data=>{
      console.log('customers:',data);
      this.customers=data;
    },
    error=>{
      console.error('error:',error)
    }
  );
}
onDelete(id: string) {
  if (!confirm('Delete this customer?')) return;
  this.customerService.delete(id).subscribe({
    next: () => {
      this.customers = this.customers.filter(c => c._id !== id);
    },
    error: (err) => {
      console.error('Delete error:', err);
      alert('Failed to delete customer');
    }
  });
}onDeleteClick(customer: Customers) {
  if(window.confirm("Are you show you want to delete the customer:"+customer.name+"?")){
this.customerService.delete(customer._id).subscribe(
  data=>{
this.initData();
  },
  error =>{
    console.error('error',error)
  }
)
  }
}
}

