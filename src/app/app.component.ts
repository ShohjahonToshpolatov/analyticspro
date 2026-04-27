import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StoreService } from './core/store.service';

@Component({ selector: 'app-root', standalone: true, imports: [RouterOutlet], template: '<router-outlet />' })
export class AppComponent implements OnInit { private store = inject(StoreService); ngOnInit(){ this.store.ensureSeed(); } }
