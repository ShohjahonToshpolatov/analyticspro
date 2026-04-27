import { Injectable, signal } from '@angular/core';
import { Activity, Customer, Order, OrderStatus, Product, User } from './models';
const K='ap_v2_';
const now=()=>new Date().toISOString();
const id=(p:string)=>p+'_'+Math.random().toString(36).slice(2,9);
@Injectable({providedIn:'root'})
export class StoreService{
  customers=signal<Customer[]>([]); products=signal<Product[]>([]); orders=signal<Order[]>([]); activities=signal<Activity[]>([]); currentUser=signal<User|null>(null); theme=signal<'dark'|'light'>('dark');
  ensureSeed(){ this.theme.set((localStorage.getItem(K+'theme') as 'dark'|'light') || 'dark'); document.documentElement.dataset['theme']=this.theme(); const u=localStorage.getItem(K+'user'); if(u) this.currentUser.set(JSON.parse(u));
    if(!localStorage.getItem(K+'customers')){ const c:Customer[]=[
      {id:id('cus'),company:'Northwind Analytics',name:'Akmal Karimov',email:'akmal@northwind.uz',phone:'+998 90 111 22 33',city:'Tashkent',status:'active',plan:'Enterprise',revenue:18400,createdAt:now(),notes:'High value B2B client. Needs monthly analytics.'},
      {id:id('cus'),company:'Yasmina Ice Cream',name:'Shohjahon Team',email:'hello@yasmina.uz',phone:'+998 99 800 20 20',city:'Nurafshon',status:'trial',plan:'Growth',revenue:6200,createdAt:now(),notes:'Testing dashboard for sales and orders.'},
      {id:id('cus'),company:'Metro Retail Group',name:'Dilshod Aliyev',email:'sales@metro.uz',phone:'+998 93 444 55 66',city:'Samarkand',status:'paused',plan:'Starter',revenue:3100,createdAt:now(),notes:'Paused because of budget review.'}];
      const p:Product[]=[
      {id:id('prd'),name:'Analytics Workspace',category:'SaaS',price:49,stock:120,active:true,rating:4.9,description:'Realtime sales analytics, dashboards and KPI tracking.'},
      {id:id('prd'),name:'CRM Automation',category:'CRM',price:79,stock:85,active:true,rating:4.7,description:'Customer management with notes, plan and status tracking.'},
      {id:id('prd'),name:'Order Operations',category:'Ops',price:99,stock:40,active:true,rating:4.8,description:'Order lifecycle, timeline, invoices and delivery control.'},
      {id:id('prd'),name:'Reporting Suite',category:'Reports',price:39,stock:160,active:false,rating:4.5,description:'Printable reports and summary exports.'}];
      const o:Order[]=[{id:id('ord'),customerId:c[0].id,productIds:[p[0].id,p[2].id],status:'shipped',amount:1480,paid:true,createdAt:now(),dueDate:future(5),timeline:makeTimeline('shipped')},{id:id('ord'),customerId:c[1].id,productIds:[p[1].id],status:'confirmed',amount:790,paid:false,createdAt:now(),dueDate:future(9),timeline:makeTimeline('confirmed')}];
      localStorage.setItem(K+'customers',JSON.stringify(c)); localStorage.setItem(K+'products',JSON.stringify(p)); localStorage.setItem(K+'orders',JSON.stringify(o)); localStorage.setItem(K+'activities',JSON.stringify([{id:id('act'),text:'Workspace seeded with demo business data',at:now(),tone:'blue'}])); }
    this.load(); }
  private load(){ this.customers.set(this.read<Customer[]>('customers',[])); this.products.set(this.read<Product[]>('products',[])); this.orders.set(this.read<Order[]>('orders',[])); this.activities.set(this.read<Activity[]>('activities',[])); }
  read<T>(n:string,fb:T):T{ try{return JSON.parse(localStorage.getItem(K+n)||'') as T}catch{return fb} }
  save(n:string,v:unknown){ localStorage.setItem(K+n,JSON.stringify(v)); this.load(); }
  login(email:string,name='Portfolio Admin'){ const u={id:'usr_1',name,email,role:'Admin' as const,avatar:name.split(' ').map(x=>x[0]).join('').slice(0,2)}; localStorage.setItem(K+'user',JSON.stringify(u)); this.currentUser.set(u); this.addActivity('User signed in to AnalyticsPro','green'); }
  logout(){ localStorage.removeItem(K+'user'); this.currentUser.set(null); }
  toggleTheme(){ const t=this.theme()==='dark'?'light':'dark'; this.theme.set(t); localStorage.setItem(K+'theme',t); document.documentElement.dataset['theme']=t; }
  addCustomer(c:Omit<Customer,'id'|'createdAt'|'revenue'>){ const arr=[{...c,id:id('cus'),createdAt:now(),revenue:0},...this.customers()]; this.save('customers',arr); this.addActivity('New customer created: '+c.company,'green'); }
  updateCustomer(c:Customer){ this.save('customers',this.customers().map(x=>x.id===c.id?c:x)); this.addActivity('Customer updated: '+c.company,'blue'); }
  deleteCustomer(cid:string){ this.save('customers',this.customers().filter(x=>x.id!==cid)); this.save('orders',this.orders().filter(o=>o.customerId!==cid)); this.addActivity('Customer deleted with related orders','red'); }
  addProduct(p:Omit<Product,'id'>){ this.save('products',[{...p,id:id('prd')},...this.products()]); this.addActivity('Product added: '+p.name,'green'); }
  updateProduct(p:Product){ this.save('products',this.products().map(x=>x.id===p.id?p:x)); this.addActivity('Product updated: '+p.name,'blue'); }
  deleteProduct(pid:string){ this.save('products',this.products().filter(x=>x.id!==pid)); this.addActivity('Product removed from catalog','red'); }
  addOrder(customerId:string,productIds:string[],paid=false){ const products=this.products().filter(p=>productIds.includes(p.id)); const amount=products.reduce((s,p)=>s+p.price*10,0); const o:Order={id:id('ord'),customerId,productIds,status:'draft',amount,paid,createdAt:now(),dueDate:future(7),timeline:makeTimeline('draft')}; this.save('orders',[o,...this.orders()]); this.addActivity('Order created for '+(this.customers().find(c=>c.id===customerId)?.company||'customer'),'green'); }
  updateOrder(o:Order){ this.save('orders',this.orders().map(x=>x.id===o.id?o:x)); }
  advanceOrder(o:Order){ const flow:OrderStatus[]=['draft','confirmed','packed','shipped','delivered']; const i=flow.indexOf(o.status); if(i>=0&&i<flow.length-1){ const status=flow[i+1]; this.updateOrder({...o,status,timeline:makeTimeline(status)}); if(status==='delivered') this.applyRevenue(o); this.addActivity('Order '+o.id+' moved to '+status,'blue'); } }
  cancelOrder(o:Order){ this.updateOrder({...o,status:'cancelled',timeline:makeTimeline('cancelled')}); this.addActivity('Order cancelled: '+o.id,'red'); }
  private applyRevenue(o:Order){ const arr=this.customers().map(c=>c.id===o.customerId?{...c,revenue:c.revenue+o.amount}:c); this.save('customers',arr); }
  addActivity(text:string,tone:Activity['tone']){ this.save('activities',[{id:id('act'),text,at:now(),tone},...this.activities()].slice(0,20)); }
  reset(){ ['customers','products','orders','activities'].forEach(x=>localStorage.removeItem(K+x)); this.ensureSeed(); }
}
function future(d:number){ const x=new Date(); x.setDate(x.getDate()+d); return x.toISOString(); }
function makeTimeline(status:OrderStatus){ const labels:OrderStatus[]=['draft','confirmed','packed','shipped','delivered']; if(status==='cancelled') return [{label:'Cancelled',at:now(),done:true,note:'Order was cancelled'}]; const idx=labels.indexOf(status); return labels.map((s,i)=>({label:s[0].toUpperCase()+s.slice(1),at:i<=idx?now():'',done:i<=idx,note:i<=idx?'Completed step':'Waiting'})); }
