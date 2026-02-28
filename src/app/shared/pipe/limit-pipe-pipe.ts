import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'limitPipe'
})
export class LimitPipePipe implements PipeTransform {

  transform(value: string, limit:number,addString:string='...'): unknown {
   // console.log('welcome' + " " +value)
    return value.length > limit ? value.slice(0,limit) + addString : value ;
  }

}
