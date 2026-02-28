import { DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { UrlsDirective } from '../shared/urls-directive';

@Component({
  selector: 'app-tv-series',
  imports: [DecimalPipe, UpperCasePipe, DatePipe, RouterLink,UrlsDirective],
  templateUrl: './tv-series.html',
  styleUrl: './tv-series.css',
})
export class TvSeries implements OnInit {

  listAllShowTvSeries:any[]=[];
  totalItemShow:any[]=[]

  apiUrl:string = 'https://api.themoviedb.org/3/discover/tv'
  seachUrl:string=`https://api.themoviedb.org/3/search/tv?`
  apikey:any = '2aaef6e4945599fdfe1d2de512815cb6';

  constructor(private  httpTvSeries:HttpClient,){

  }
  ngOnInit(): void {
    this.getTvShowList();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  getTvShowList(){
    const totalPages = 40;
    const allTvSeries:any[] =[];
    
    for (let tvpage = 1; tvpage <= totalPages; tvpage++) {
        const urlTvShow = `${this.apiUrl}?api_key=${this.apikey}&with_origin_country=IN&language=en-US&sort_by=popularity.desc&page=${tvpage}`
        this.httpTvSeries.get(urlTvShow).subscribe((tvSeriesData:any)=>{
          allTvSeries.push(...tvSeriesData.results)
          //console.log(allTvSeries.length)
        })
        if(tvpage == totalPages){
          //console.log(`Fetched  tv show:`);
          this.listAllShowTvSeries = allTvSeries;
         // console.log(this.listAllShowTvSeries)
        }
    }
  }
  searchTvSeries(val:any){
    const list:any[]=[]
    let url:string = `${this.seachUrl}query=${val}&include_adult=false&api_key=${this.apikey}`;
    if(val !=""){
        this.httpTvSeries.get(`${url}`).subscribe((data:any)=>{
        //console.log(data.total_pages);
        this.listAllShowTvSeries = data.results
      })
    }
    else{
      this.getTvShowList()
    }
    
  }


}

