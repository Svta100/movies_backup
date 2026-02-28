import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-footer',
  imports: [RouterLink,DatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {

  currentDate: Date = new Date();
  constructor() { }
  ngOnInit(): void {
    this.getOrCreateDeviceId()
  }
  getOrCreateDeviceId(): string {
    let deviceId = localStorage.getItem('device_id');

    if (!deviceId) {
      deviceId = crypto.randomUUID();
      localStorage.setItem('device_id', deviceId);

      // get location only on first creation
      //this.getUserState();
    }

    return deviceId;
  }
  
}
