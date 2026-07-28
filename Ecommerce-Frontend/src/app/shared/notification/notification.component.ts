import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Notification } from '../../services/notification.service';
import { WebSocketService } from '../../services/web-socket.service';
@Component({
  selector: 'app-notification',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css'
})
export class NotificationComponent implements OnInit {
  notification: Notification | null = null;
  constructor(private notificationService: NotificationService, private webSocketService: WebSocketService) { }
  ngOnInit(): void {
    this.subscribeNotification();
    this.webSocketService.recieveNotification();
    //this.subscribeSocketNotification();
  }
  subscribeNotification() {
    this.notificationService.notification$.subscribe((data: any) => {
      this.notification = data;
    })
  }
  /*subscribeSocketNotification(){
    this.webSocketService.recieveNotification().subscribe((data:any)=>{
      this.notification = data;
    })
  }*/

}
