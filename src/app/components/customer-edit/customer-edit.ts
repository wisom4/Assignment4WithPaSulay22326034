import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { Customer } from '../../services/customer';
import { Customers } from '../../models/customer.model';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-customer-edit',
  imports: [MatButtonModule, RouterLink,RouterModule,ReactiveFormsModule,FormsModule,MatFormFieldModule,MatInputModule,MatIconModule],
  templateUrl: './customer-edit.html',
  styleUrl: './customer-edit.css',
})
export class CustomerEdit {
  private activateRouter = inject(ActivatedRoute);
private customerService = inject(Customer);
customer!: Customers;
customerId!: string;

form!: FormGroup;
router = inject(Router);
ngOnInit(): void {
  //get customer id from url
this.customerId=this.activateRouter.snapshot.params['id'];

this.form= new FormGroup({
  name: new  FormControl('',Validators.required),
   email: new  FormControl('',Validators.email),
    phone: new  FormControl('',Validators.required)
});


if(this.customerId){
  this.customerService.getById(this.customerId).subscribe(
    data=>{
      this.customer=data;
      this.form.patchValue(data);
    },
    error=>{
      console.error('ERROR:',error)
    }
  )
}


}



onSubmit() {
  if(this.form.valid){
    this.customerService.put(this.customerId,this.form.value).subscribe(
      data=> {
        console.log('data posted');
        this.router.navigate([""]);
      },
      error=> {
        console.error('error:',error);
      }
    )
  }
}
}
