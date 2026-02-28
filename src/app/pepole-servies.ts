import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PepoleServies {
  apiUrl:string='https://api.themoviedb.org/3/person/popular?api_key=';
  apiKey:string='2aaef6e4945599fdfe1d2de512815cb6'
  constructor(private httpPeople:HttpClient){}

  getListPeople(){
    return this.httpPeople.get(`${this.apiUrl}${this.apiKey}`)
  }

  getDetailsPeopleServies(id:any){
    return this.httpPeople.get(`https://api.themoviedb.org/3/person/${id}?api_key=${this.apiKey}&language=en-US`)
  }
  
  getDetailsPeopleMovieCreditsServies(id:any){
    return this.httpPeople.get(`https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=${this.apiKey}&language=en-US`)
  }

  getDetailsPeopleImaseServies(id:any){
    return this.httpPeople.get(`https://api.themoviedb.org/3/person/${id}/images?api_key=${this.apiKey}&language=en-US`)
  }
}
