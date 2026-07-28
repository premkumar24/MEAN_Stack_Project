import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { NotificationService } from '../../services/notification.service';
@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  message: any;
  constructor(private fb: FormBuilder, private apiService: ApiService, private router: Router,private notificationService : NotificationService) {
    // Initialize the form group
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }


  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }


  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }
    this.apiService.loginUser(this.loginForm.value).subscribe({
      next: (data) => {
        if(data && data.token){
          this.apiService.setAuthToken(data.token);
          this.message = data.message;
          this.loginForm.reset();
          this.router.navigate(['/product']);
          this.notificationService.showNotification(data.message,'success');
        }
        else{
          this.notificationService.showNotification(data.message,'error');
        }
        
      },
      error: (err) => {
        this.message = err.message;
        this.notificationService.showNotification(err.message,'error');
        this.loginForm.reset();
      }
    })
  }
}
