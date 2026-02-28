import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contactus',
  imports: [ReactiveFormsModule,CommonModule,FormsModule],
  templateUrl: './contactus.html',
  styleUrl: './contactus.css',
})
export class Contactus implements OnInit{
  contactForm:any
  showPop:boolean= false
  constructor(private FormBuild:FormBuilder){}

  ngOnInit(): void {
    this.contactForm = this.FormBuild.group({
      name:['',[Validators.required]],
      email:['',[Validators.required,Validators.email]],
      subject:['',[Validators.required]],
      phone:['',[Validators.required]],
      address:['',[Validators.required]],
      message:['',[Validators.required]]

    })
  }

  submitFrom(val:any){
    console.log(this.contactForm.value)
    this.showPop = true;
    this.contactForm.reset()
    setTimeout( ()=>{
       this.showPop = false;
    },4000)
  }
}
