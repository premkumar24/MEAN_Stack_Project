import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'date',
  standalone:true
})
export class DatePipes implements PipeTransform {

  transform(value: Date, ...args: unknown[]): String {
    var date = new Date(value);
    return ((date.getDate() > 10) ? (date.getDate()) : "0"+(date.getDate())) + '-' + ((date.getMonth()+1 > 10) ? (date.getMonth()+1) : "0"+(date.getMonth()+1))  + '-' + date.getFullYear() + " " + date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds()
  }

}
