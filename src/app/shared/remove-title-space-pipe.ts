import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'removeTitleSpace'
})
export class RemoveTitleSpacePipe implements PipeTransform {

  transform(value: string, search: string, replaceWith: string, ...args: string[]): string {
    //console.log(value)
   if (!value) {
    return ''
   }
    else{
      return value.split(search).join(replaceWith);
    }
  }

}
