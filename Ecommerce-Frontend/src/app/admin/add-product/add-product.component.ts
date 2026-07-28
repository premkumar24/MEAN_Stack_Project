import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { NotificationService } from '../../services/notification.service';
import { WebSocketService } from '../../services/web-socket.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent {
  addProductForm: FormGroup;
  selectedFile: File | null = null;
  message: any;
  constructor(private fb: FormBuilder, private apiService: ApiService, private notificationService: NotificationService, private webSocketService: WebSocketService, private router: Router) {
    this.addProductForm = this.fb.group({
      name: ['', Validators.required],
      cost: ['', [Validators.required, Validators.min(0)]],
      image: ['', Validators.required]
    })
  }

  onFileSelect(event: any) {
    this.selectedFile = event.target.files[0];
    var name = event.target.files[0].name;
    this.addProductForm.get('image')?.setValue(name);
    console.log("file " + this.selectedFile + event);
  }

  onSubmit() {
    console.log("Submiting");
    if (this.addProductForm.invalid || !this.selectedFile) {
      console.log(this.addProductForm);
      return;
    }


    const formData = new FormData();
    formData.append('name', this.addProductForm.get('name')?.value);
    formData.append('cost', this.addProductForm.get('cost')?.value);
    formData.append('image', this.selectedFile);

    this.apiService.addProduct(formData).subscribe(({
      next: (data: any) => {
        this.message = data.message;
        this.notificationService.showNotification(data.message, 'success');
        this.router.navigate(['/product']);
        this.webSocketService.sendNotification("New Product Added , Check in Product page !");
      },
      error: (err: any) => {
        this.message = err.message;
        this.notificationService.showNotification(err.message, 'error');
      }
    }))
  }
}
