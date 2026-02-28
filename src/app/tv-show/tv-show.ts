import { DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { UrlsDirective } from "../shared/urls-directive";

@Component({
  selector: 'app-tv-show',
  imports: [DatePipe, UpperCasePipe, DecimalPipe, RouterLink, UrlsDirective],
  templateUrl: './tv-show.html',
  styleUrl: './tv-show.css',
})
export class TvShow implements OnInit {
  listAllShowTv:any[]=[];
  apiUrl:string = 'https://api.themoviedb.org/3/discover/tv'
  seachUrl:string=`https://api.themoviedb.org/3/search/tv?`
  apikey:string = '2aaef6e4945599fdfe1d2de512815cb6';

  constructor(
    private  httpTvShow:HttpClient,
  ){

  }
  ngOnInit(): void {
    this.getTvShowList();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  getTvShowList(){
    const totalPages = 20;
    const allTvShow:any[] =[];

    for (let tvpage = 1; tvpage <= totalPages; tvpage++) {
        const urlTvShow = `${this.apiUrl}?api_key=${this.apikey}&include_adult=ture&include_video=true&language=en-US&sort_by=popularity.desc&page=${tvpage}`
        this.httpTvShow.get(urlTvShow).subscribe((tvData:any)=>{
          allTvShow.push(...tvData.results)
          //console.log(allTvShow.length)
        })
        if(tvpage == totalPages){
          console.log(`Fetched  tv show:`);
          this.listAllShowTv = allTvShow;
          //console.log(this.listAllShowTv)
        }
      }
  }
  searchTvshow(val:any){
    const list:any[]=[]
    let url:string = `${this.seachUrl}query=${val}&include_adult=false&api_key=${this.apikey}`;
     if(val !=""){
        this.httpTvShow.get(`${url}`).subscribe((data:any)=>{
        //console.log(data.total_pages);
        this.listAllShowTv = data.results
      })
     }
     else{
      this.getTvShowList()
     }
  }


}


