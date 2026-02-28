import { CommonModule, DatePipe, DecimalPipe, UpperCasePipe, } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";
import { MovieService } from '../movie-service';
import { LimitPipeDescriptionPipe } from '../shared/pipe/limit-pipe-description-pipe';
import { CustomeDirective } from '../shared/custome-directive';
import { UrlsDirective } from '../shared/urls-directive';
import { RemoveTitleSpacePipe } from '../shared/remove-title-space-pipe';

@Component({
  selector: 'app-movieslists',
  imports: [DatePipe, UpperCasePipe, DecimalPipe, RouterLink, CommonModule, LimitPipeDescriptionPipe, CustomeDirective, UrlsDirective, RouterOutlet,RemoveTitleSpacePipe],
  templateUrl: './movieslists.html',
  styleUrl: './movieslists.css',
})
export class Movieslists implements OnInit {

  listMovies: any[] = [];
  genreList: any[] = []

  apiUrl: string = 'https://api.themoviedb.org/3/discover/movie'
  apikey: string = '2aaef6e4945599fdfe1d2de512815cb6';
  apiUrlFilter: string = `https://api.themoviedb.org/3/search/movie`
  apilist: string = `https://api.themoviedb.org/3/genre/movie/list?api_key=`

  constructor(
    private httpMovies: HttpClient,
    private filterByLanguage: MovieService
  ) {
    this.genresList()
  }

  ngOnInit(): void {
    this.getAllMoviesList()
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  genresList() {
    //debugger
    this.httpMovies.get(`${this.apilist}${this.apikey}`).subscribe((data: any) => {
      // console.log("genres", data.genres)
      this.genreList = data.genres
    })
  }

  onchangeFilter(val: any) {
    let cateId: number = val.target.value;
    let numberOfpage: number = 50;
    let filterMovies: any[] = []
    if (cateId == 0) {
      this.getAllMoviesList()
    }
    else {
      for (let page = 1; page <= numberOfpage; page++) {
        const categoryFilter = `${this.apiUrl}?api_key=${this.apikey}&with_genres=${cateId}&page=${page}`
        this.httpMovies.get(`${categoryFilter}`).subscribe((data: any) => {
          // console.log('filter id ', data.results)
          filterMovies.push(...data.results)
          //this.listMovies = data.results
          //console.log(page)
          if (page === numberOfpage) {
            // console.log('Fetched 400 movies:', this.listMovies);
            this.listMovies = filterMovies
          }

        })
      }
    }
  }

  getAllMoviesList() {
    const totalPages = 50;
    const allMovies: any[] = []

    for (let page = 1; page <= totalPages; page++) {
      const url = `${this.apiUrl}?api_key=${this.apikey}&include_adult=false&include_video=true&language=en-US&page=${page}&sort_by=popularity.desc`
      //console.log('url', url)
      this.httpMovies.get(url).subscribe((dataList: any) => {
        allMovies.push(...dataList.results);
        //console.log(allMovies)
        if (page === totalPages) {
          // console.log('Fetched 40 movies:', this.listMovies);
          // Optionally assign to a component variable:
          this.listMovies = allMovies;
        }
      })
    }
  }


  filterShow(val: any) {
    let totalPages = 50;
    let allMovies: any[] = []
    console.log(val)
    if (val == "") {
      this.getAllMoviesList()
    }
    else {
      for(let i= 1; i<=totalPages; i++){
        this.httpMovies.get(`${this.apiUrlFilter}?query=${val}&include_adult=false&language=en-US&api_key=${this.apikey}&page=${i}`).subscribe((fil: any) => {
         // console.log('fil', fil)
          allMovies.push(...fil.results)
          if(i===totalPages){
             //console.log(allMovies)
              this.listMovies = allMovies
          }
        })
      }
    }
  }

  filterlanguage(val: any) {
    //console.log(val)
    let langCode: string = val.target.value;
    //console.log(langCode)
    if (langCode == "All") {
      this.getAllMoviesList()
    }
    else {
      let filterPages: number = 50;
      let filterMoviesLang: any[] = []

      for (let page = 1; page <= filterPages; page++) {
        this.filterByLanguage.filterByLanguage(langCode, page).subscribe((data: any) => {
          filterMoviesLang.push(...data.results)
          if (page === filterPages) {
            this.listMovies = filterMoviesLang
          }
        })
      }
    }
  }

}
