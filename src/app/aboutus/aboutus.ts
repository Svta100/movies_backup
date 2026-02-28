import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Testimonials } from "../testimonials/testimonials";

@Component({
  selector: 'app-aboutus',
  imports: [Testimonials],
  templateUrl: './aboutus.html',
  styleUrl: './aboutus.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class Aboutus {
  swiperBreakpoints = {
    0: { slidesPerView: 1,spaceBetween: 10},
    480: { slidesPerView: 2,spaceBetween: 15 },
    768: { slidesPerView: 3 ,spaceBetween: 15},
    1024: { slidesPerView: 5,spaceBetween: 15 },
  };
  swiperBreakpointsTeam = {
    0: { slidesPerView: 1,spaceBetween: 10},
    480: { slidesPerView: 2,spaceBetween: 15 },
    768: { slidesPerView: 2,spaceBetween: 15},
    1024: { slidesPerView: 3,spaceBetween: 15 },
  };
}
