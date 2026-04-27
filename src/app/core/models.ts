export type Status = 'active'|'trial'|'paused';
export type OrderStatus = 'draft'|'confirmed'|'packed'|'shipped'|'delivered'|'cancelled';
export interface User { id:string; name:string; email:string; role:'Admin'|'Manager'; avatar:string; }
export interface Customer { id:string; company:string; name:string; email:string; phone:string; city:string; status:Status; plan:'Starter'|'Growth'|'Enterprise'; revenue:number; createdAt:string; notes:string; }
export interface Product { id:string; name:string; category:string; price:number; stock:number; active:boolean; rating:number; description:string; }
export interface Timeline { label:string; at:string; done:boolean; note:string; }
export interface Order { id:string; customerId:string; productIds:string[]; status:OrderStatus; amount:number; paid:boolean; createdAt:string; dueDate:string; timeline:Timeline[]; }
export interface Activity { id:string; text:string; at:string; tone:'green'|'blue'|'amber'|'red'; }
