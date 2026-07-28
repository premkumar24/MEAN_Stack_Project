import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table-grid',
  imports: [CommonModule],
  standalone : true,
  templateUrl: './table-grid.component.html',
  styleUrl: './table-grid.component.css'
})
export class TableGridComponent {
  @Input() objectGrid : any;
  @Input() headers :any;
  
  getKeys(obj:any){
    return Object.keys(obj)
  }
}
