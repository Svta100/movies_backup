import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-news',
  imports: [DatePipe, NgClass,CommonModule],
  templateUrl: './news.html',
  styleUrl: './news.css',
})
export class News {
  movies: any[] = [];
  newslistdata:any[]=[];


  apiUrl = 'https://api.themoviedb.org/3/person/71070';
  apiKey = '2aaef6e4945599fdfe1d2de512815cb6';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadMovies();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.newslsit();
  }

  loadMovies() {
    const headers = new HttpHeaders({
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyYWFlZjZlNDk0NTU5OWZkZmUxZDJkZTUxMjgxNWNiNiIsIm5iZiI6MTY3OTU2MTQwMi45MDUsInN1YiI6IjY0MWMxMmJhMTQyZWYxMDBiYTM2NmY4MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YK7B2l4_c1gOe1-lItp7mmxgPaOWoU7X4bfUcjrbGwQ',
      Accept: 'application/json',
    });

    this.http.get(this.apiUrl, { headers }).subscribe({
      next: (res: any) => {
        this.movies = res;
       // console.log('api',this.movies);
      },
      error: (err) => {
       // console.error('API Error:', err);
      }
    });
  }

  newslsit(){
    this.http.get('https://api.nytimes.com/svc/news/v3/content/nyt/movies.json?api-key=ZDNsV1fGEAr6uaYA3Pr2aSuAXjCe2F5X').subscribe((data:any)=>{
      //console.log(data.results);
      this.newslistdata=data.results;
      
    })
  }

}
