import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'limitPipeDescription'
})
export class LimitPipeDescriptionPipe implements PipeTransform {

  transform(value:string, limit:number=200,addEnd:string='...', ...args: unknown[]): unknown {
    //console.log(value.length)
    return value.length > limit ? value.slice(0,limit) + '' + addEnd : value ;
  }

}
