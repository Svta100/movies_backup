import { Component, OnInit,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DecimalPipe, NgClass, SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LimitPipePipe } from '../shared/pipe/limit-pipe-pipe';
import { LimitPipeDescriptionPipe } from '../shared/pipe/limit-pipe-description-pipe';
import { MovieService } from '../movie-service';

@Component({
  selector: 'app-home',
  imports: [DecimalPipe, RouterLink, NgClass,LimitPipePipe,LimitPipeDescriptionPipe,DecimalPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class Home implements OnInit {

  homeListBanner:any[]=[];

  swiperBreakpoints = {
    0: { slidesPerView: 2,spaceBetween: 10 },
    480: { slidesPerView: 2,spaceBetween: 15 },
    768: { slidesPerView: 3 ,spaceBetween: 15},
    1024: { slidesPerView: 5,spaceBetween: 15 },
  };

  homeListTrending:any[] = [];
  homeListTrendingMovies:any[] = [];
  homeListTrendingTvShow:any[] = [];
  topHomeRateSeries:any[] =[];
  topHomeAiringToday:any[] =[];
  topHomePopularSeries:any[] =[];
  topHomeRateSerieson_the_air:any[]=[]

  popularMovies:any[]=[];
  NowPlayingMovies:any[]=[];
  topRateListMovies:any[]=[];

  apikey:string = '2aaef6e4945599fdfe1d2de512815cb6';
  apiUrl:string = 'https://api.themoviedb.org/3/trending/all/week?api_key=';
  homeApi:string = 'https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1&api_key='

  apilist: string = `https://api.themoviedb.org/3/genre/movie/list?api_key=`
  genreMap:{ [key: number]: string } = {};


  constructor(
    private httpMoviesList:HttpClient,
    private moviesServies:MovieService

  ){}

  ngOnInit(){
    this.getGenres()
     //this.homeBannerShow()
     this.getLsitMoviesTv();
     this.getLsitMovies();
     this.getListPopular()
     this.getLsitTvShow();
     this.getTopRateSeries();
     this.getTopRateSeriesAironTop();
     this.getTopRateSeriesPopular();
     this.getTopRateSerieson_the_air();
     this.getListNowPlayingMovies();
     this.getListTopRateMovies();
  }

  getLsitMoviesTv(){
    this.httpMoviesList.get(`${this.apiUrl}${this.apikey}`).subscribe( (dataList:any)=>{
      this.homeListTrending = dataList.results
      //console.log('home', this.homeListTrending)
    })
  }
  getLsitMovies(){
    this.httpMoviesList.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=${this.apikey}`).subscribe( (dataList:any)=>{
      this.homeListTrendingMovies = dataList.results
      //console.log('home', this.homeListTrendingMovies)
    })
  }
  getListPopular(){
    this.httpMoviesList.get(`https://api.themoviedb.org/3/movie/popular?api_key=${this.apikey}`).subscribe( (dataList:any)=>{
      this.popularMovies = dataList.results
      //console.log('home', this.popularMovies)
    })
  }
  getListNowPlayingMovies(){
    this.httpMoviesList.get(`https://api.themoviedb.org/3/movie/now_playing?api_key=${this.apikey}`).subscribe( (dataList:any)=>{
      this.NowPlayingMovies = dataList.results
      // console.log('home', this.NowPlayingMovies)
    })
  }
  getListTopRateMovies(){
    this.httpMoviesList.get(`https://api.themoviedb.org/3/movie/top_rated?api_key=${this.apikey}`).subscribe( (dataList:any)=>{
      this.topRateListMovies = dataList.results
     // console.log('home', this.topRateListMovies)
    })
  }
  getLsitTvShow(){
    this.httpMoviesList.get(`https://api.themoviedb.org/3/trending/tv/day?api_key=${this.apikey}`).subscribe( (dataList:any)=>{
      this.homeListTrendingTvShow = dataList.results
      // console.log('home', this.homeListTrendingTvShow)
    })
  }

  getTopRateSeries(){
    this.httpMoviesList.get(`https://api.themoviedb.org/3/tv/top_rated?api_key=${this.apikey}`).subscribe( (dataList:any)=>{
      this.topHomeRateSeries = dataList.results
      // console.log('home', this.topHomeRateSeries)
    })
  }
  getTopRateSeriesAironTop(){
    this.httpMoviesList.get(`https://api.themoviedb.org/3/tv/airing_today?api_key=${this.apikey}`).subscribe( (dataList:any)=>{
      this.topHomeAiringToday = dataList.results
      // console.log('home', this.topHomeAiringToday)
    })
  }
  getTopRateSerieson_the_air(){
    this.httpMoviesList.get(`https://api.themoviedb.org/3/tv/on_the_air?api_key=${this.apikey}`).subscribe( (dataList:any)=>{
      this.topHomeRateSerieson_the_air = dataList.results
      //console.log('home', this.topHomeRateSerieson_the_air)
    })
  }
  getTopRateSeriesPopular(){
    this.httpMoviesList.get(`https://api.themoviedb.org/3/tv/popular?api_key=${this.apikey}`).subscribe( (dataList:any)=>{
      this.topHomePopularSeries = dataList.results
      // console.log('home', this.topHomePopularSeries)
    })
  }

  getGenres(){
    this.httpMoviesList.get<any>(`${this.apilist}${this.apikey}`).subscribe( res=>{
     // console.log('reff', res.genres);
      res.genres.forEach((g: any) => {
        this.genreMap[g.id] = g.name;
        //console.log( 'this', this.genreMap)
      //  console.log('reff',res.genres)
      });
      this.homeBannerShow()
    })
   // console.log( 'this', this.genreMap)
    
  }

  homeBannerShow(){
    this.httpMoviesList.get(`${this.homeApi}${this.apikey}`).subscribe( (homeData:any)=>{
     // console.log("banner", homeData.results);
      this.homeListBanner = homeData.results;  
        this.homeListBanner.forEach(movie => {
        const genreNames = movie.genre_ids.map(
          (id: number) => this.genreMap[id]
        );
      });
    })
   // console.log(this.genreMap[12])
  }


  
}
