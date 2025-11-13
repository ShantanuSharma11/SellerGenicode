import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Router } from '@angular/router';
@Component({
  selector: 'app-booth-assets',
  imports: [Header],
  templateUrl: './booth-assets.html',
  styleUrl: './booth-assets.css',
})
export class BoothAssets {
  constructor(private router:Router){}
previous()
{
  this.router.navigate(['/kyc']);
}

}
