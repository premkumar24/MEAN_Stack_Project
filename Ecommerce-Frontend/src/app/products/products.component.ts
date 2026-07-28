import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { NotificationService } from '../services/notification.service';
import { UpdateProductComponent } from '../admin/update-product/update-product.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [CommonModule,UpdateProductComponent],
  standalone: true,
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
  schemas : [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProductsComponent implements OnInit {
  products: any = [];
  isloading: boolean = true;
  message: any = "";
  selectedProduct: any = null;
  showProductDeleteModal: boolean = false;
  showProductUpdateModal: boolean = false;
  isAdmin: boolean = false;
  userId: Number = 0;

  constructor(private apiService: ApiService, private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.fetchProduct();
    this.getRole();
    this.getId();
  }

  getRole() {
    this.apiService.role$.subscribe((data: any) => {
      if (data == 'admin') this.isAdmin = true;
      else this.isAdmin = false;
    })
  }

  getId() {
    this.apiService.id$.subscribe((data: any) => {
      this.userId = data;
    })
  }

  openProductDeleteModal(product: any) {
    this.showProductDeleteModal = true;
    this.selectedProduct = product;
  }

  closeProductDeleteModal(event: any) {
    this.showProductDeleteModal = false;
    this.selectedProduct = [];
  }

  openProductUpdateModal(product: any) {
    if (this.isAdmin) {
      this.showProductUpdateModal = true;
      this.selectedProduct = product;
    }
  }

  closeProductUpdateModal(event: any) {
    this.showProductUpdateModal = false;
    this.selectedProduct = [];
  }

  increaseQuantity(product: any) {
    product.quantity = product.quantity + 1;
  }

  decreaseQuantity(product: any) {
    if (product.quantity > 1)
      product.quantity = product.quantity - 1;
  }

  updateQuantity(product: any, event: any) {
    const value = parseInt(event.target.value, 10);
    product.quantity = value > 0 ? value : 1;
  }

  fetchProduct() {
    this.apiService.getAllProducts().subscribe(({
      next: (data: any) => {
        this.products = data.products;
        this.message = data.message;
        this.isloading = false;
        this.products = this.products.map((product: any) => ({
          ...product,
          quantity: 1,
        }));
      },
      error: (err) => {
        console.log("error " + JSON.stringify(err));
        this.message = err.error.message;
        this.notificationService.showNotification(err.error.message, 'error');
        this.isloading = false;
      }
    }))
  }

  deleteProduct() {
    this.apiService.deleteProduct(this.selectedProduct).subscribe(({
      next: (data: any) => {
        this.message = data.message;
        this.notificationService.showNotification(data.message, 'success');
        this.closeProductDeleteModal(null);
        this.selectedProduct = null;
        this.fetchProduct();
      },
      error: (err: any) => {
        this.message = err.message;
        this.notificationService.showNotification(err.message, 'error');
        this.closeProductDeleteModal(null);
      }
    }))
  }

  onProductUpdate(event:any) {
    this.notificationService.showNotification(event,'success');
    this.fetchProduct();
    this.closeProductUpdateModal(null);
  }

  addToCart(product: any) {
    var cartObj: any = { "userId": this.userId, "productId": product.Id, "quantity": product.quantity }
    this.apiService.addToCart(cartObj).subscribe(({
      next: (data: any) => {
        this.notificationService.showNotification(data.message, "success");
      },
      error: (err: any) => {
        this.notificationService.showNotification(err.error.message, "error");
      }
    }))

  }


}
