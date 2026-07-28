import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { NotificationService } from '../services/notification.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {

  userId: any;
  cartItem: any = [];
  constructor(private apiService: ApiService, private notificationService: NotificationService,private router : Router) { }

  ngOnInit(): void {
    this.getUser();
    this.getCartItems();

  }

  getCartItems() {
    this.apiService.getCartItemByUser(this.userId).subscribe(({
      next: (data: any) => {
        this.cartItem = data.cartItems;
      },
      error: (err) => {
        this.notificationService.showNotification(err.error.message, "error");
      }
    }))
  }

  getUser() {
    this.apiService.id$.subscribe((data: any) => {
      this.userId = data;
    })
  }

  getTotalItems() {
    return this.cartItem.length;
  }

  getTotalPrice() {
    var totalCost = 0;
    this.cartItem.forEach((items: any) => {
      totalCost = totalCost + (items.Cost * items.Quantity);
    });
    return totalCost
  }

  checkout() {
    var orderObj: any =
    {
      "userId": this.userId,
      "TotalCost": this.getTotalPrice(),
      "orderItems": this.cartItem
    }
    this.apiService.addOrder(orderObj).subscribe(({
      next: (data: any) => {
        this.notificationService.showNotification(data.message, "success");
        setTimeout(()=>{
          this.removeFromCart(this.userId,"UserId");
          this.router.navigate(['/orders']);
        },3000)
        
      },
      error: (err: any) => {
        this.notificationService.showNotification(err.error.message, "error");
      }
    }))
  }

  removeFromCart(id: any,obj : any) {
    this.apiService.removeCart(id,obj).subscribe(({
      next: (data: any) => {
        this.notificationService.showNotification(data.message, "success");
        this.getCartItems();
      },
      error: (err: any) => {
        this.notificationService.showNotification(err.error.message, "error");
      }
    }))
  }

  decreaseQuantity(cart: any) {
    if (cart.Quantity > 1)
      cart.Quantity = cart.Quantity - 1;
  }

  increaseQuantity(cart: any) {
    cart.Quantity = cart.Quantity + 1;
  }
}
