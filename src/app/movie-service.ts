import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  TMDB_TOKEN: string = `eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyYWFlZjZlNDk0NTU5OWZkZmUxZDJkZTUxMjgxNWNiNiIsIm5iZiI6MTY3OTU2MTQwMi45MDUsInN1YiI6IjY0MWMxMmJhMTQyZWYxMDBiYTM2NmY4MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YK7B2l4_c1gOe1-lItp7mmxgPaOWoU7X4bfUcjrbGwQ`
  constructor(private httpMoviesdetails:HttpClient){}

  apiUrl:string= `https://api.themoviedb.org/3/movie/`;
  apikey:string = '2aaef6e4945599fdfe1d2de512815cb6';

  getHeader(){
    return {
      headers:{
        Authorization:`Bearer ${this.TMDB_TOKEN}`
      }
    }
  }
  upcominHomeMovies(page:any){
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const fromDate = tomorrow.toISOString().split('T')[0];
    return this.httpMoviesdetails.get(`${this.apiUrl}upcoming?api_key=${this.apikey}&include_adult=false&minimum=${fromDate}&maximum=2026-12-31&page=${page}`)
  }
  getMoviesDetails(id:any){
    return this.httpMoviesdetails.get(`${this.apiUrl}${id}?api_key=${this.apikey}`)
  }
  getCredit(id:any){
    return this.httpMoviesdetails.get(`${this.apiUrl}${id}/credits?api_key=${this.apikey}`)
  }
  getSimilarMovies(id:any){
    return this.httpMoviesdetails.get(`${this.apiUrl}${id}/similar?api_key=${this.apikey}`)
  }
  getRecommendMovies(id:any){
    return this.httpMoviesdetails.get(`${this.apiUrl}${id}/recommendations?api_key=${this.apikey}`)
  }
  getImageslist(id:any){
    return this.httpMoviesdetails.get(`${this.apiUrl}${id}/images?api_key=${this.apikey}`)
  }
  getKeywordslist(id:any){
        return this.httpMoviesdetails.get(`${this.apiUrl}${id}/keywords?api_key=${this.apikey}`)
  }

  filterByLanguage(langCode:string,pages:number){
    return this.httpMoviesdetails.get(`https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=true&language=${langCode}&page=${pages}&sort_by=popularity.desc&with_origin_country=${langCode}`,this.getHeader());
  }


  getProvidersServies(movie_id:number){
    return this.httpMoviesdetails.get(`https://api.themoviedb.org/3/movie/${movie_id}/watch/providers?api_key=${this.apikey}`)
  }
}
