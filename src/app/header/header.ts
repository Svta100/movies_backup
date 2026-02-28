import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, ViewChild, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, RouterOutlet,CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  scrolled:boolean = false
  auth:any
  constructor(){
    this.checkAuth()
  }

  @ViewChild('menu') menu!: ElementRef;
  @ViewChild('toggleBtn') toggleBtn! : ElementRef;

  closeByLink() {
    const isOpen = this.menu.nativeElement.classList.contains('show');
    if (isOpen) {
      this.toggleBtn.nativeElement.click();
    }
  }

  @HostListener('document:click', ['$event'])

  handleOutsideClick(event: Event){
    const menuEl = this.menu.nativeElement;
    const toggleEl = this.toggleBtn.nativeElement;

    const clickedInsideMenu = menuEl.contains(event.target);
    const clickedToggle = toggleEl.contains(event.target);
    const isOpen = menuEl.classList.contains('show');

    if (!clickedInsideMenu && !clickedToggle && isOpen) {
      toggleEl.click(); // CLOSE NAVBAR
    }
  }

   @HostListener('window:scroll', [])
    onWindowScroll() {
      if (window.scrollY > 50) {
        this.scrolled = true;
      } else {
        this.scrolled = false;
      }
    }
  checkAuth(){
     this.auth = localStorage.getItem('UserLogin')
  }

} 
