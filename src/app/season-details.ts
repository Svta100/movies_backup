import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SeasonDetailsService {
  constructor(private httpClentServies:HttpClient,) {} 

  getSeasonDetails(tvId:any, seasonNumber:any){
    return this.httpClentServies.get(`https://api.themoviedb.org/3/tv/${tvId}/season/${seasonNumber}?api_key=2aaef6e4945599fdfe1d2de512815cb6&language=en-US`);
  }
}