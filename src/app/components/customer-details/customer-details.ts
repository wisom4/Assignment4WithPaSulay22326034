import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Customer } from '../../services/customer';
import { Customers } from '../../models/customer.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customer-details',
  imports: [CommonModule],
  templateUrl: './customer-details.html',
  styleUrl: './customer-details.css',
})
export class CustomerDetails implements OnInit {

private activateRouter = inject(ActivatedRoute);
private customerService = inject(Customer);
customer!: Customers;
customerId!: string;

ngOnInit(): void {
  //get customer id from url
this.customerId=this.activateRouter.snapshot.params['id'];
if(this.customerId){
  this.customerService.getById(this.customerId).subscribe(
    data=>{
      this.customer=data;
    },
    error=>{
      console.error('ERROR:',error)
    }
  )
}
console.log('customerId:',this.customerId)

}
}
