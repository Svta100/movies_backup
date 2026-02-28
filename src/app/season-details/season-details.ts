import { HttpClient } from '@angular/common/http';
import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeasonDetailsService } from '../season-details';

@Component({
  selector: 'app-season-details',
  imports: [RouterLink],
  templateUrl: './season-details.html',
  styleUrl: './season-details.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SeasonDetails implements OnInit{
  
  seasonId:any;
  seasonNumber:any;
  seasonDetails:any;
  episodesDetails:any;

  constructor(
    private routeActive:ActivatedRoute,
    private seviesDetailsRouter:SeasonDetailsService
  ) { }

  swiperBreakImagespoints = {
    0: { slidesPerView: 2,spaceBetween: 10},
    480: { slidesPerView: 2,spaceBetween: 15 },
    768: { slidesPerView: 3 ,spaceBetween: 15},
    1024: { slidesPerView: 3,spaceBetween: 15 },
    1100: { slidesPerView: 3,spaceBetween: 15 },
    1200: { slidesPerView: 3,spaceBetween: 15 },
    1400: { slidesPerView: 3,spaceBetween: 15 },
    1500: { slidesPerView: 3,spaceBetween: 15 },
  };


  ngOnInit(): void {
    this.seasonId = this.routeActive.snapshot.paramMap.get('id') || '';
    this.seasonNumber = this.routeActive.snapshot.paramMap.get('season_number') || '';
    console.log(this.seasonId, this.seasonNumber);
    this.seviesDetailsRouter.getSeasonDetails(this.seasonId, this.seasonNumber).subscribe( (data:any)=>{
     // console.log(data);
      this.seasonDetails = data;
      this.episodesDetails = data.episodes;
      //console.log(this.episodesDetails);
    })

  }



}
