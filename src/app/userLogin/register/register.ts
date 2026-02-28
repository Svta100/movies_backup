import { Component } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  showPassword:boolean=false;
  loginStatus: 'success' | 'error' | null = null;
  registerData:any;

  constructor(private resData:FormBuilder){
    this.registerData = this.resData.group({
      userName:['',[Validators.required]],
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required]]
    })
  }

  registerForm(val:any){
    let resName = val.value.userName;
    let resPassword = val.value.password;
    let resEmail = val.value.email;
    //console.log(val.value)
    localStorage.setItem('resName',resName);
    localStorage.setItem('resPassword',resPassword);
    localStorage.setItem('resEmail',resEmail);
    this.loginStatus = 'success'
    setTimeout(() => {
          this.loginStatus = null;
        }, 3000);
    this.registerData.reset()
  }

  togglePassword(){
    this.showPassword = !this.showPassword
  }

}
