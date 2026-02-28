import { Directive, HostListener } from '@angular/core';
import { Router } from '@angular/router';

@Directive({
  selector: '[appUrlsDirective]'
})
export class UrlsDirective {

  constructor(private _router:Router) { }
  @HostListener( 'keyup', ['$event'])

  onclick(event:Event){
      const el = event.target as HTMLInputElement;
      console.log(el.value);
      this._router.navigate([], {
      queryParams: { filter: el.value},
      queryParamsHandling: 'merge'
    });
  }
}
