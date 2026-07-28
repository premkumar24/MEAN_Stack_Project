import { Routes } from '@angular/router';
import { AdminGaurd } from './Guards/adminGaurd';
import { userGuard } from './Guards/user.guard';

export const routes: Routes = [
    { path: 'product', loadComponent: () => import('./products/products.component').then(m => m.ProductsComponent) },
    { path: 'cart', loadComponent: () => import('./cart/cart.component').then(m => m.CartComponent), canActivate: [userGuard] },
    { path: 'orders', loadComponent: () => import('./orders/orders.component').then(m => m.OrdersComponent), canActivate: [userGuard] },
    { path: 'login', loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent)},
    { path: 'register', loadComponent: () => import('./auth/register/register.component').then(m => m.RegisterComponent) },
    { path: 'home', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent) },
    { path: 'chat', loadComponent: () => import('./chat/chat.component').then(m => m.ChatComponent), canActivate: [userGuard] },
    { path: 'profile', loadComponent: () => import('./profile/profile.component').then(m => m.ProfileComponent),canActivate:[userGuard] },
    { path: 'add-product', loadComponent: () => import('./admin/add-product/add-product.component').then(m => m.AddProductComponent), canActivate: [AdminGaurd] },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '**', redirectTo: 'home' }
];
