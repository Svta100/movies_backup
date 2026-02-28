import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-team-member',
  imports: [],
  templateUrl: './team-member.html',
  styleUrl: './team-member.css',
})
export class TeamMember implements OnInit{
  constructor() {}
  
  ngOnInit(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
