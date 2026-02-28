import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TvSeries } from '../tv-series';
import { DatePipe, SlicePipe } from '@angular/common';

@Component({
  selector: 'app-tv-series-details',
  imports: [DatePipe,SlicePipe,RouterLink],
  templateUrl: './tv-series-details.html',
  styleUrl: './tv-series-details.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class TvSeriesDetails implements OnInit {
  tvSeriesId: any;
  tvDetails: any = null;
  getsimilar:any[]=[];
  getRecommanded:any[] =[];
  getCast:any[] =[];
  getCrew:any[]= [];
  getImagesList:any[]=[]


  swiperBreakpointsTv = {
    0: { slidesPerView: 2, spaceBetween: 10 },
    480: { slidesPerView: 2, spaceBetween: 15 },
    768: { slidesPerView: 4, spaceBetween: 15 },
    900: { slidesPerView: 4, spaceBetween: 15 },
    1024: { slidesPerView: 7, spaceBetween: 15 },
  };
  swiperpointsTv = {
    0: { slidesPerView: 2, spaceBetween: 10 },
    480: { slidesPerView: 2, spaceBetween: 15 },
    768: { slidesPerView: 4, spaceBetween: 15 },
    900: { slidesPerView: 4, spaceBetween: 15 },
    1024: { slidesPerView: 5, spaceBetween: 15 },
  };
  swiperpointsTvcast = {
    0: { slidesPerView: 2, spaceBetween: 10 },
    480: { slidesPerView: 2, spaceBetween: 15 },
    768: { slidesPerView: 4, spaceBetween: 15 },
    900: { slidesPerView: 4, spaceBetween: 15 },
    1024: { slidesPerView: 5, spaceBetween: 15 },
    1200: { slidesPerView: 6, spaceBetween: 15 },
  };


  constructor(
    private routeActive: ActivatedRoute,
    private serviesTvSeries: TvSeries
  ) { }

  ngOnInit(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    //this.tvSeriesId = this.routeActive.snapshot.paramMap.get('id') || "'";

    this.routeActive.paramMap.subscribe(params => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.tvSeriesId = params.get('id') || '';
      this.loadTvSeriesDetails();
    });
  }
  loadTvSeriesDetails() {
    this.serviesTvSeries.getTvSeriesDetails(this.tvSeriesId).subscribe((res: any) => {
      //console.log(res);
      this.tvDetails = res
    })

    this.serviesTvSeries.getTvSeriesSimilar(this.tvSeriesId).subscribe( (data:any)=>{
      //console.log(data.results)
      this.getsimilar = data.results;
    })
    this.serviesTvSeries.getTvSeriesRecommeded(this.tvSeriesId).subscribe( (data:any)=>{
      //console.log(data.results)
      this.getRecommanded = data.results;
    })
    this.serviesTvSeries.getTvSeriesCast(this.tvSeriesId).subscribe( (data:any)=>{
      //console.log('Cast', data)
      this.getCast = data.cast;
      this.getCrew = data.crew;
    })
    this.serviesTvSeries.getTvSeriesImages(this.tvSeriesId).subscribe( (data:any)=>{
     // console.log('image', data)
      this.getImagesList = data.backdrops;
    })
  }
}

