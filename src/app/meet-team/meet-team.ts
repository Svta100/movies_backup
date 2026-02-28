import { Component, OnInit } from '@angular/core';
import { Testimonials } from "../testimonials/testimonials";

@Component({
  selector: 'app-meet-team',
  imports: [Testimonials],
  templateUrl: './meet-team.html',
  styleUrl: './meet-team.css',
})
export class MeetTeam implements OnInit{
 constructor(){}
 ngOnInit(): void {
   window.scrollTo({ top: 0, behavior: 'smooth' });
 }
}
