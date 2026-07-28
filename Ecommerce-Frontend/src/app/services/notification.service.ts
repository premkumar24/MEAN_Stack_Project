import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Notification{
  message : string;
  type : 'success' | 'error' | 'info' | 'warning';
}

@Injectable({
  providedIn: 'root'
})

export class NotificationService {
  private notificationSubject = new BehaviorSubject<Notification | null>(null);
  notification$ = this.notificationSubject.asObservable();

  constructor() { }

  showNotification(message: any, type: 'success' | 'error' | 'info' | 'warning') {
    this.notificationSubject.next({ message,type });

    setTimeout(()=>{
      this.clearNotification();
    },3000)
  }
  clearNotification(){
    this.notificationSubject.next(null);
  }
}
