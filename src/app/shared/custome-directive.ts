import { Directive,HostListener } from '@angular/core';
import { Router } from '@angular/router';


@Directive({
  selector: '[appCustomeDirective]',
})
export class CustomeDirective {

  constructor(private _router:Router) {
  }

  @HostListener('change',['$event'])

  onChanges(event: Event){
      const select = event.target as HTMLSelectElement;
      const selectedText = select.selectedOptions[0].text;
      const selectedValue = select.value;
      //console.log(selectedText);  // 👉 Action, Comedy
      // console.log(selectedValue); // 👉 id
      this._router.navigate([], {
      queryParams: { filter: selectedText },
      queryParamsHandling: 'merge'
    });
  }

}
