import { Component, Input } from '@angular/core';
@Component({selector:'stat-card',standalone:true,template:`<div class="stat"><span>{{label}}</span><strong>{{value}}</strong><small>{{hint}}</small></div>`})
export class StatCard{ @Input() label=''; @Input() value=''; @Input() hint=''; }
