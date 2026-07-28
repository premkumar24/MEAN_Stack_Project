import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { NotificationService } from '../services/notification.service';
import { TableGridComponent } from '../shared/table-grid/table-grid.component';
import { DatePipes } from '../pipe/date.pipe';
@Component({
  selector: 'app-orders',
  imports: [CommonModule, TableGridComponent],
  standalone: true,
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css',
})
export class OrdersComponent implements OnInit {
  userId: any;
  orderItems: any = [];
  headers: any = ["Product Name", "Product Cost", "Quantity", "Ordered At"]
  constructor(private apiService: ApiService, private notificationService: NotificationService,private datePipe :DatePipes) { }
  ngOnInit(): void {
    this.getUser();
    this.getOrders();
  }
  getOrders() {
    this.apiService.getOrder(this.userId).subscribe(({
      next: (data: any) => {
        this.orderItems = data.orders;
        this.orderItems = this.orderItems.map((items: any) => {
          items.OrderedAt = this.datePipe.transform(items.OrderedAt);
          return items

        })
      },
      error: (err: any) => {
        this.notificationService.showNotification(err.error.message, "error");
      }
    }))
  }
  getUser() {
    this.apiService.id$.subscribe((data: any) => {
      this.userId = data;
      return;
    })
  }
}
