import { HttpClient } from '@angular/common/http';
import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { PepoleServies } from '../pepole-servies';
import { ActivatedRoute, RouterLink} from '@angular/router';
import { DatePipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { Testimonials } from '../testimonials/testimonials';
import { News } from '../news/news';

@Component({
  selector: 'app-people-details',
  imports: [DatePipe,UpperCasePipe,RouterLink,SlicePipe,Testimonials,News],
  templateUrl: './people-details.html',
  styleUrl: './people-details.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class PeopleDetails implements OnInit{
    peopleId:any;
    peopleDetails:any;
     
    peopleMovieCast:any;
    peopleMovieCrew:any;
    peopleImages:any;

    constructor(
      private peopleRoute:ActivatedRoute,
      private httpClient:HttpClient,
      private peopleService:PepoleServies
    ) {}

    swiperBreakImagespoints = {
      0: { slidesPerView: 2,spaceBetween: 10},
      480: { slidesPerView: 2,spaceBetween: 15 },
      768: { slidesPerView: 3 ,spaceBetween: 15},
      1024: { slidesPerView: 5,spaceBetween: 15 },
    };


  ngOnInit(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    this.peopleId = this.peopleRoute.snapshot.paramMap.get('id') || '';
    this.peopleService.getDetailsPeopleServies(this.peopleId).subscribe( (data:any)=>{
      //console.log(data)
      this.peopleDetails = data;
    })

  
    this.peopleService.getDetailsPeopleMovieCreditsServies(this.peopleId).subscribe( (data:any)=>{
     // console.log('movie_credits',data)
      this.peopleMovieCast = data.cast;
      this.peopleMovieCrew = data.crew;
    })

    this.peopleService.getDetailsPeopleImaseServies(this.peopleId).subscribe( (data:any)=>{
      //console.log('images',data)
      this.peopleImages = data.profiles;
    })




  }
  

}
