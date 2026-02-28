import { DecimalPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { UrlsDirective } from '../shared/urls-directive';
import { RemoveTitleSpacePipe } from '../shared/remove-title-space-pipe';

@Component({
  selector: 'app-people-list',
  imports: [RouterLink,DecimalPipe,UrlsDirective,RemoveTitleSpacePipe],
  templateUrl: './people-list.html',
  styleUrl: './people-list.css',
}) 
export class PeopleList implements OnInit {

   peoplelist:any[]=[]
   apiUrl:string='https://api.themoviedb.org/3/person/popular?api_key=';
   apiKey:string='2aaef6e4945599fdfe1d2de512815cb6';

   searchApiUrl:string='https://api.themoviedb.org/3/search/person?';

   constructor(private httpPeople:HttpClient){}
     
    ngOnInit(): void {
      this.getListPeople()
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    getListPeople(){
      let totalPage = 100;
      let getlist:any[]=[]
      for(let i=1;i<=totalPage;i++){
        this.httpPeople.get(`${this.apiUrl}${this.apiKey}&language=en-IN&page=${i}`).subscribe( (list:any)=>{
          //console.log(list)
         // console.log(list.results)
          getlist.push(...list.results)
          // this.peoplelist = list.results
          if(i== totalPage){
            this.peoplelist = getlist
          }
        })
      }
    }

    searchPeople(val:any){
      this.httpPeople.get(`${this.searchApiUrl}&api_key=${this.apiKey}&query=${val.target.value}&include_adult=false&language=en-US&page=1`).subscribe( (list:any)=>{
        this.peoplelist = list.results;
        this.peoplelist = this.peoplelist.filter(person =>
          person.profile_path !== null
        ); 
        if(val.target.value==''){
          this.getListPeople()
        }
      })
    }

    


}
