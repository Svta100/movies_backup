import { Component, OnInit } from '@angular/core';
import { MovieService } from '../movie-service';
import { CommonModule, DecimalPipe } from '@angular/common';
import { LimitPipeDescriptionPipe } from '../shared/pipe/limit-pipe-description-pipe';
import { RouterLink } from '@angular/router';
import { RemoveTitleSpacePipe } from '../shared/remove-title-space-pipe';

@Component({
  selector: 'app-new-movies',
  imports: [CommonModule,DecimalPipe,LimitPipeDescriptionPipe,RouterLink,RemoveTitleSpacePipe],
  templateUrl: './new-movies.html',
  styleUrl: './new-movies.css',
})
export class NewMovies implements OnInit{

  upComingListMovies:any[]=[]

  constructor(private moviesServies:MovieService){}


  ngOnInit(): void {
    this.homeNewMoviesComing();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  

  homeNewMoviesComing(){
    let totalPages:any;
    let allComingMoives:any[] =[]
    this.moviesServies.upcominHomeMovies(1).subscribe((data:any)=>{
      //console.log(data.total_pages)
      totalPages = data.total_pages;
        for(let i=1; i<=totalPages;i++){
            this.moviesServies.upcominHomeMovies(i).subscribe((data:any)=>{
              //console.log(data)
              allComingMoives.push(...data.results)
             // console.log(allComingMoives);
              if(i===totalPages){
                this.upComingListMovies = allComingMoives
              }
            })
        }
    })
  }
}
