import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Footer } from "./footer/footer";
import { Home } from "./home/home";

@Component({
  selector: 'app-root',
  imports: [Header, Footer,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('noxe');
  userName:any
  constructor(){
    //localStorage.setItem('UserLogin', 'false');
  }

  ngOnInit(): void {
     this.checkLogin()
  }

  checkLogin(){

  }

}
