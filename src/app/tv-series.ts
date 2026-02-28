import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TvSeries {
  apiUrl:string= `https://api.themoviedb.org/3/tv/`;
  apikey:string = '2aaef6e4945599fdfe1d2de512815cb6';

  constructor(private httpTvSeries:HttpClient){}

  getTvSeriesDetails(id:any){
    return this.httpTvSeries.get(`${this.apiUrl}${id}?api_key=${this.apikey}`)
  }
  getTvSeriesSimilar(id:any){
    return this.httpTvSeries.get(`${this.apiUrl}${id}/similar?api_key=${this.apikey}`)
  }
  getTvSeriesRecommeded(id:any){
    return this.httpTvSeries.get(`${this.apiUrl}${id}/recommendations?api_key=${this.apikey}`)
  }
  getTvSeriesCast(id:any){
    return this.httpTvSeries.get(`${this.apiUrl}${id}/credits?api_key=${this.apikey}`)
  }
  getTvSeriesImages(id:any){
    return this.httpTvSeries.get(`${this.apiUrl}${id}/images?api_key=${this.apikey}`)
  }
}
