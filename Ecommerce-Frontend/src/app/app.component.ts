import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { ApiService } from './services/api.service';
import { NotificationComponent } from './shared/notification/notification.component';
import { PrefixPipe } from './pipe/prefix.pipe';

@Component({
  selector: 'app-root',
  imports: [RouterModule, CommonModule, NotificationComponent,PrefixPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent implements OnInit {
  title = 'Ecommerce';
  role: any ;
  customerName: any ;
  constructor(private router: Router, private apiService: ApiService) { }

  ngOnInit(): void {
    this.getRole();
    this.getName();
  }

  getRole() {
    this.apiService.role$.subscribe((data: any) => {
      console.log("role "+data);
      this.role = data;
    })
  }

  getName() {
    this.apiService.name$.subscribe((data: any) => {
      console.log("customer Name "+data);
      this.customerName = data;
    })

  }
  logout() {
    this.apiService.removeAuthToken();
  }
}
