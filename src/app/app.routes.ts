import { Routes } from '@angular/router';
import { Movieslists } from './movieslists/movieslists';
import { Home } from './home/home';
import { TvShow } from './tv-show/tv-show';
import { TvSeries } from './tv-series/tv-series';
import { News } from './news/news';
import { MoviesDetails } from './movies-details/movies-details';
import { MeetTeam } from './meet-team/meet-team';
import { Aboutus } from './aboutus/aboutus';
import { NewsList } from './news-list/news-list';
import { TvSeriesDetails } from './tv-series-details/tv-series-details';
import { TvDetails } from './tv-details/tv-details';
import { Contactus } from './contactus/contactus';
import { Error } from './error/error';
import { PeopleList } from './people-list/people-list';
import { PeopleDetails } from './people-details/people-details';
import { SeasonDetails } from './season-details/season-details';
import { NewMovies } from './new-movies/new-movies';
import { UserLogin } from './userLogin/user-login';
import { authGuard } from './Auth-Guards/auth-guard';

export const routes: Routes = [
    {
        path:'',
        component:Home,
       
    },
    {
        path:'home',
        component:Home,
        
    },
    {
        path:'newsList',
        component:NewsList
    },
    {
        path:'aboutus',
        component:Aboutus
    },
    {
        path:'contactus',
        component:Contactus
    },
    {
        path:'newMovies',
        component:NewMovies
    },
    {
        path:'moviesList',
        component:Movieslists,
        canActivate:[authGuard],
        children:[
            
        ]

    },
    {
        path:'moviesDetails/:id',
        component:MoviesDetails,
        canActivate:[authGuard]
    },
    {
        path:'moviesDetails/:id/:title',
        component:MoviesDetails,
        canActivate:[authGuard]
    },
    {
        path:'tvShow',
        component:TvShow,
        canActivate:[authGuard]
        
    },
    {
        path:'tvShowDetails/:id',
        component:TvDetails
    },
    {
        path:'tvSeries',
        component:TvSeries,
        canActivate:[authGuard]
    },
    {
        path:'tvSeriesDetails/:id',
        component:TvSeriesDetails,
        
    },
    {
        path:'peoplelist',
        component:PeopleList
    },
    {
        path:'people-details/:id',
        component:PeopleDetails,
        canActivate:[authGuard]
    },
    {
        path:'people-details/:id/:name',
        component:PeopleDetails,
        canActivate:[authGuard]
    },
    {
        path:'season-details/:id/:season_number',
        component:SeasonDetails
    },
    {
        path:'meetTeam',
        component:MeetTeam
    },
    {
        path:'user/login',
        component:UserLogin,
    },
    {
        path:'**',
        component:Error
    }

];
