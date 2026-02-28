import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Login } from './login/login';
import { Register } from './register/register';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-login',
  imports: [Login,Register,CommonModule],
  templateUrl: './user-login.html',
  styleUrl: './user-login.css',
  encapsulation:ViewEncapsulation.None
})
export class UserLogin implements OnInit{
  islogin:boolean=false;
  isActiveLogin:boolean=true;
  isActiveRegister:boolean=false;
  constructor(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  ngOnInit(): void {
    this.checkIsLogin();
    //this.checkUserNamePass();
  }

  checkIsLogin(){
    let checkUserName = localStorage.getItem('resEmail');
    let checkUserPassword = localStorage.getItem('resPassword');
    if(checkUserName && checkUserPassword){
      this.loginBtn();
      //console.log(checkUserName,checkUserPassword);
     
    }
    else{
      this.registerBtn()
    }
  }
  
  loginBtn(){
     this.islogin = true;
     this.isActiveLogin = true;
     this.isActiveRegister = false;
  }
  registerBtn(){
    this.islogin = false;
    this.isActiveRegister = true;
    this.isActiveLogin = false;
  }
  

  
}
