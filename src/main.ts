import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app/app.component';
import { authGuard } from './app/core/auth.guard';

const routes: Routes = [
  { path: 'auth', loadComponent: () => import('./app/pages/auth/auth.component').then(m => m.AuthComponent) },
  { path: '', loadComponent: () => import('./app/layout/shell.component').then(m => m.ShellComponent), canActivate: [authGuard], children: [
    { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    { path: 'dashboard', loadComponent: () => import('./app/pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
    { path: 'customers', loadComponent: () => import('./app/pages/customers/customers.component').then(m => m.CustomersComponent) },
    { path: 'products', loadComponent: () => import('./app/pages/products/products.component').then(m => m.ProductsComponent) },
    { path: 'orders', loadComponent: () => import('./app/pages/orders/orders.component').then(m => m.OrdersComponent) },
    { path: 'reports', loadComponent: () => import('./app/pages/reports/reports.component').then(m => m.ReportsComponent) },
    { path: 'settings', loadComponent: () => import('./app/pages/settings/settings.component').then(m => m.SettingsComponent) }
  ]},
  { path: '**', redirectTo: 'dashboard' }
];

bootstrapApplication(AppComponent, { providers: [provideRouter(routes), provideAnimations()] }).catch(err => console.error(err));
