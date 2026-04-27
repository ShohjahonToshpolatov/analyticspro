import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { StoreService } from '../core/store.service';
@Component({standalone:true,selector:'app-shell',imports:[RouterOutlet,RouterLink,RouterLinkActive],template:`
<aside class="side"><div class="brand"><span>AP</span><div><b>AnalyticsPro</b><small>Local SaaS CRM</small></div></div><nav>
<a routerLink="/dashboard" routerLinkActive="on">Dashboard</a><a routerLink="/customers" routerLinkActive="on">Customers</a><a routerLink="/products" routerLinkActive="on">Products</a><a routerLink="/orders" routerLinkActive="on">Orders</a><a routerLink="/reports" routerLinkActive="on">Reports</a><a routerLink="/settings" routerLinkActive="on">Settings</a>
</nav><button class="ghost" (click)="logout()">Logout</button></aside>
<main class="main"><header class="top"><div><b>Enterprise workspace</b><small>Everything saved in localStorage</small></div><div class="top-actions"><button class="ghost" (click)="store.toggleTheme()">{{store.theme()==='dark'?'Light':'Dark'}} mode</button><span class="avatar">{{store.currentUser()?.avatar || 'AP'}}</span></div></header><router-outlet /></main>`,styles:[``]})
export class ShellComponent{store=inject(StoreService);router=inject(Router);logout(){this.store.logout();this.router.navigateByUrl('/auth')}}
