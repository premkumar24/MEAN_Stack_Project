import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { io } from 'socket.io-client';
import { Notification, NotificationService } from './notification.service';
import { Socket } from 'ngx-socket-io';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {


  private NotificationSubject = new BehaviorSubject<Notification | null>(null);
  notification$ = this.NotificationSubject.asObservable();
  userId : any = "";

  constructor(private notificationService: NotificationService, private socket: Socket,private apiService: ApiService) {
    //console.log("WEBsocket service")
    this.apiService.id$.subscribe((data:any)=>{
      this.userId = data;
      if(this.userId !=null && this.userId != "")
        this.socket.emit("userConnect",this.userId)
    })

    this.socket.on('connect', () => {
      console.log("Socket Connected " + this.socket.id);
    })

    //this.socket.emit("userConnect",this.userId)
  }

  sendMessage(SenderId:any, RecieverId:any, Message:any) {
    this.socket.emit("sendMessage", SenderId, RecieverId, Message);
  }

  recieveMessage() {
    /*return new Observable((observer: any) => {
      this.socket.on("recieveMessage", (message: any) => {
        console.log("Message Received " + message)
        observer.next(message);
      })
    })*/

    return this.socket.fromEvent("recieveMessage")
  }

  sendNotification(data: any) {
    this.socket.emit("sendNotification", data);
  }

  recieveNotification() {
    //return new Observable((observer: any) => {
    this.socket.on("recieveNotification", (notification: any) => {
      console.log("added New product " + notification);
      this.notificationService.showNotification(notification, "info")
      //observer.next({ "message": notification, "type": "info" });

    })
    //})
  }

}
