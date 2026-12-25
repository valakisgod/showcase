export const facilities=[{id:'core',capacity:5000},{id:'north',capacity:3000},{id:'east',capacity:3000},{id:'west',capacity:3000},{id:'south',capacity:2500},{id:'supply',capacity:4000},{id:'reserve',capacity:2000}] as const;
export const products=['alloy','electronics','components','materials'] as const;
export type Facility=typeof facilities[number]['id'];
export type Product=typeof products[number];
export type Cargo={id:number;from:Facility;to:Facility;product:Product;quantity:number};
export type Network={stock:Record<Facility,Record<Product,number>>;cargo:Cargo[]};
export const links:readonly (readonly [Facility,Facility])[]=[['core','north'],['core','east'],['core','west'],['core','south'],['core','supply'],['core','reserve'],['north','east'],['west','south'],['supply','south'],['reserve','north']];
export function seedNetwork():Network{const rows=[[900,800,700,600],[700,600,650,510],[500,480,500,440],[800,700,650,580],[300,300,300,300],[300,250,250,200],[50,40,40,40]];return {stock:Object.fromEntries(facilities.map((f,i)=>[f.id,Object.fromEntries(products.map((p,j)=>[p,rows[i][j]]))])) as Network['stock'],cargo:[]}}
export function occupied(n:Network,id:Facility){return products.reduce((sum,p)=>sum+n.stock[id][p],0)}
export function incoming(n:Network,id:Facility){return n.cargo.filter(c=>c.to===id).reduce((sum,c)=>sum+c.quantity,0)}
export function total(n:Network){return facilities.reduce((sum,f)=>sum+occupied(n,f.id),0)+n.cargo.reduce((sum,c)=>sum+c.quantity,0)}
export function dispatch(n:Network,c:Cargo):Network{const dest=facilities.find(f=>f.id===c.to);if(!dest||!facilities.some(f=>f.id===c.from)||!products.includes(c.product)||!Number.isSafeInteger(c.quantity)||c.quantity<=0||!Number.isSafeInteger(c.id)||c.id<=0||n.cargo.length>=40||n.cargo.some(x=>x.id===c.id)||!links.some(([a,b])=>(a===c.from&&b===c.to)||(b===c.from&&a===c.to))||n.stock[c.from][c.product]<c.quantity||occupied(n,c.to)+incoming(n,c.to)+c.quantity>dest.capacity)return n;return {stock:{...n.stock,[c.from]:{...n.stock[c.from],[c.product]:n.stock[c.from][c.product]-c.quantity}},cargo:[...n.cargo,{...c}]}}
export function receive(n:Network,id:number):Network{const c=n.cargo.find(x=>x.id===id);if(!c)return n;return {stock:{...n.stock,[c.to]:{...n.stock[c.to],[c.product]:n.stock[c.to][c.product]+c.quantity}},cargo:n.cargo.filter(x=>x.id!==id)}}
export function cancel(n:Network,id:number):Network{const c=n.cargo.find(x=>x.id===id);if(!c)return n;const f=facilities.find(x=>x.id===c.from)!;if(occupied(n,c.from)+incoming(n,c.from)+c.quantity>f.capacity)return n;return {stock:{...n.stock,[c.from]:{...n.stock[c.from],[c.product]:n.stock[c.from][c.product]+c.quantity}},cargo:n.cargo.filter(x=>x.id!==id)}}
