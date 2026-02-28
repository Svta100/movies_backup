import { Component, OnInit } from '@angular/core';
import { News } from "../news/news";
import { HttpClient } from '@angular/common/http';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-news-list',
  imports: [News, RouterLink],
  templateUrl: './news-list.html',
  styleUrl: './news-list.css',
})
export class NewsList implements OnInit{
  categoryList:any;
  categoryList2:any;
  apikey:string= "2aaef6e4945599fdfe1d2de512815cb6"
  apiUrl:string = "https://api.themoviedb.org/3/genre/movie/list?api_key="
  apiUrl2:string = "https://api.themoviedb.org/3/genre/tv/list?api_key="
  constructor(private httpClient:HttpClient){}
  
  ngOnInit(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.getGerensList();
    
  }

  getGerensList(){
   this.httpClient.get(`${this.apiUrl}${this.apikey}`).subscribe( (data:any)=>{
      //console.log('lknfl',data.genres)
      this.categoryList= data.genres;
      //console.log(this.categoryList)
   }) 
   this.httpClient.get(`${this.apiUrl2}${this.apikey}`).subscribe( (data:any)=>{
      //console.log('lknfl',data.genres)
      this.categoryList2= data.genres;
      //console.log(this.categoryList)
   })  
  }

  
  
}
