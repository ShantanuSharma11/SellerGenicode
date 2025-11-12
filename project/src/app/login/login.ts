import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginModel } from '../login.model';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  constructor(private http:HttpClient){}
   Model: LoginModel = new LoginModel();
  // private _url = 'http://localhost:4200/assets/db.json';

  onSubmit() {
    console.log(this.Model);
    this.http.post('http://localhost:4200/assets/db.json/', this.Model).subscribe(res => {
    console.log('Data sent!', res);
  });


  }
}
