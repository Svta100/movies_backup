import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { MovieService } from '../movie-service';
import { CommonModule, CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { RemoveTitleSpacePipe } from '../shared/remove-title-space-pipe';

@Component({
  selector: 'app-movies-details',
  imports: [DecimalPipe, RouterLink, CommonModule, RouterOutlet,RemoveTitleSpacePipe,CurrencyPipe,DatePipe],
  templateUrl: './movies-details.html',
  styleUrl: './movies-details.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class MoviesDetails implements OnInit{
  id:any
  moviesId:any;
  moviesName:any
  moviesDetails:any;
  getSimilarMovies:any[]=[];
  getRecommedMovies:any[]=[];
  getCastList:any[]= [];
  getCrewList:any[]=[];
  getImageshow:any[]= [];
  provided:any[]=[];
  keyWordList:any[]=[];

  swiperBreakpointsCast = {
    0: { slidesPerView: 2 ,spaceBetween: 10},
    480: { slidesPerView: 2,spaceBetween: 15 },
    768: { slidesPerView: 4 ,spaceBetween: 15},
    900: { slidesPerView: 5 ,spaceBetween: 15},
    1024: { slidesPerView: 7,spaceBetween: 15 },
  };

  swiperBreakpoints = {
    0: { slidesPerView: 2,spaceBetween: 10},
    480: { slidesPerView: 2,spaceBetween: 15 },
    768: { slidesPerView: 3 ,spaceBetween: 15},
    1024: { slidesPerView: 5,spaceBetween: 15 },
  };

  constructor (
    private routeActive:ActivatedRoute,
    private serviesRoute:MovieService,
    private route:Router

  ){}
  ngOnInit(): void {
    // window.scrollTo({ top: 0, behavior: 'smooth' });
    //   this.moviesId = this.routeActive.snapshot.paramMap.get('id') || '';
    //   this.moviesName = this.routeActive.snapshot.paramMap.get('title');
     // console.log(this.moviesName)

     this.routeActive.paramMap.subscribe(params => {
      window.scrollTo({ top: 0, behavior: 'smooth' });

      this.moviesId = params.get('id') || '';
      this.moviesName = params.get('title');

      // console.log('Movies Name :', this.moviesName);
      this.loadMoviesDetails();
      this.getProviders();
      this.getKeywords()
     });
   }

   loadMoviesDetails(){
    this.serviesRoute.getMoviesDetails(this.moviesId).subscribe((data:any)=>{
      // console.log("hekoko", data)
        this.moviesDetails = data;
        //console.log(this.moviesDetails)
      })

      this.serviesRoute.getCredit(this.moviesId).subscribe((dataCredit:any)=>{
        //console.log("cast", dataCredit)
        this.getCastList = dataCredit.cast;
        this.getCrewList = dataCredit.crew;
        // console.log('cast', this.getCastList)
      })

      this.serviesRoute.getSimilarMovies(this.moviesId).subscribe((simiData:any)=>{
       // console.log(simiData.results)
        this.getSimilarMovies = simiData.results
      })
      this.serviesRoute.getRecommendMovies(this.moviesId).subscribe((simiData:any)=>{
        //console.log(simiData.results)
        this.getRecommedMovies = simiData.results
      })

      this.serviesRoute.getImageslist(this.moviesId).subscribe((data:any)=>{
          //console.log(data)
          this.getImageshow = data.backdrops;
      })
      this.serviesRoute.getKeywordslist(this.moviesId).subscribe((data:any)=>{
       // console.log("check Keyworks",data.keywords)
      })
 
   }
   getProviders(){
      this.serviesRoute.getProvidersServies(this.moviesId).subscribe((res:any)=>{
        const data = res as any;
        //console.log('provider',  data)
        this.provided = data.results;
       // console.log(this.provided.AU)
      })
   }

   getKeywords(){
    this.serviesRoute.getKeywordslist(this.moviesId).subscribe((data:any)=>{
      //console.log('keyword', data);
      this.keyWordList = data.keywords;
    })
   }
  
}
