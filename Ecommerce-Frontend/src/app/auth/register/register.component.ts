import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule,FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { NotificationService } from '../../services/notification.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  imports: [CommonModule,ReactiveFormsModule],
  standalone:true,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  message : any;
  constructor(private fb: FormBuilder,private apiService: ApiService,private notificationService : NotificationService,private router : Router) {
    // Initialize the form group
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(10)]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    });
}
get name() {
  return this.registerForm.get('name');
}

get email() {
  return this.registerForm.get('email');
}

get phone() {
  return this.registerForm.get('phone');
}

get address() {
  return this.registerForm.get('address');
}

get password() {
  return this.registerForm.get('password');
}

get confirmPassword() {
  return this.registerForm.get('confirmPassword');
}

onSubmit() {
  if (this.registerForm.invalid) {
    return;
  }
  this.apiService.registerUser(this.registerForm.value).subscribe({
    next : (data) =>{
      this.message = data.message;
      this.notificationService.showNotification(data.message,"success");
      this.router.navigate(['/login']);
    },
    error : (err) =>{
      this.message = err.message;
      this.notificationService.showNotification(err.error.message,"error");
      this.registerForm.reset();
    }
  }
  )
  
}
}
