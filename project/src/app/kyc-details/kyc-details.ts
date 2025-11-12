import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-kyc-details',
  imports: [Header,FormsModule,CommonModule],
  templateUrl: './kyc-details.html',
  styleUrl: './kyc-details.css',
})
export class KycDetails  {
  constructor(private router:Router){}

  onSubmit(value:any)
  {
     console.log(value);
  }
  gonext()
  {
    this.router.navigate(['booth']);
  }


}
