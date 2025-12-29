import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { Form, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Customer } from '../../services/customer';
import { error } from 'console';

@Component({
  selector: 'app-customer-create',
  imports: [MatButtonModule, RouterLink,RouterModule,ReactiveFormsModule,FormsModule,MatFormFieldModule,MatInputModule,MatIconModule],
  templateUrl: './customer-create.html',
  styleUrl: './customer-create.css',
})
export class CustomerCreate implements OnInit{

  private customerService = inject(Customer);
    form!: FormGroup;
  router = inject(Router);


onSubmit() {
  if(this.form.valid){
    this.customerService.post(this.form.value).subscribe(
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


    ngOnInit(): void {
this.form= new FormGroup({
  name: new  FormControl('',Validators.required),
   email: new  FormControl('',Validators.email),
    phone: new  FormControl('',Validators.required)
});
  }

  
}
