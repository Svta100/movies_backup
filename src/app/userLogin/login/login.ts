import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login  {
    showPassword:boolean=false

    loginStatus: 'success' | 'error' | null = null;
    loginData:any;

    constructor(private formbuilder:FormBuilder,
      private router:Router,
      private activeRoute:ActivatedRoute
    ){
      this.loginData = this.formbuilder.group({
        user:['',[Validators.required,Validators.email]],
        password:['',Validators.required]
      })
    
      
    }


    loginSubmitForm(form:FormGroup){
      // console.log(form.value.user);
      // console.log(form.value);
      if (form.invalid) return;
      const { user, password } = form.value;
      //console.log(form.value)
      let checkUserName = localStorage.getItem('resEmail')
      let checkUserPassword = localStorage.getItem('resPassword')
      
      console.log(checkUserName,checkUserPassword)
      if(user !== checkUserName || password !== checkUserPassword){
       // localStorage.setItem('UserLogin', 'false')
         this.loginStatus = 'error';
        setTimeout(() => {
          this.loginStatus = null;
        }, 3000);
        return
      }
      this.loginStatus = 'success';
      localStorage.setItem('UserLogin', 'true')
      setTimeout(() => {
          this.loginStatus = null;
        }, 3000);
      localStorage.setItem('loggedUser', user);
      localStorage.setItem('loggedPass', password);

      const returnUrl = this.activeRoute.snapshot.queryParamMap.get('returnUrl') || 'home';
      this.router.navigateByUrl(returnUrl);

      this.loginData.reset()
    }

     togglePassword(){
      this.showPassword = !this.showPassword
    }


}
