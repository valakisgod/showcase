export const markets=['north','central','south'] as const;
export const segments=['consumer','business','enterprise'] as const;
export type Market=typeof markets[number];
export type Segment=typeof segments[number];
export type RecordRow={id:number;month:number;market:Market;segment:Segment;revenue:number;cost:number;orders:number;visits:number};
export type Metric='revenue'|'cost'|'orders'|'visits'|'profit';
export const metrics:Metric[]=['revenue','cost','orders','visits','profit'];
export const seed=():RecordRow[]=>Array.from({length:108},(_,i)=>{const month=Math.floor(i/9)+1,orders=25+(i*19+month*7)%95,revenue=orders*(40+(i*11)%90);return {id:i+1,month,market:markets[i%3],segment:segments[Math.floor(i/3)%3],orders,revenue,cost:Math.round(revenue*(.45+(i%7)*.055)),visits:orders*8+(i*31)%350}});
export const value=(r:RecordRow,k:Metric)=>k==='profit'?r.revenue-r.cost:r[k];
export const sum=(rows:RecordRow[],k:Metric)=>rows.reduce((s,r)=>s+value(r,k),0);
export const bounded=(v:number,max=10000000)=>Number.isFinite(v)?Math.max(0,Math.min(max,Math.round(v))):0;
export function filterRows(rows:RecordRow[],from:number,to:number,market:string,segment:string){return rows.filter(r=>r.month>=from&&r.month<=to&&(market==='all'||r.market===market)&&(segment==='all'||r.segment===segment))}
export function monthly(rows:RecordRow[],metric:Metric,from=1,to=12){return Array.from({length:to-from+1},(_,i)=>{const month=from+i,rs=rows.filter(r=>r.month===month);return {month,count:rs.length,value:rs.length?sum(rs,metric):null}})}
export function summary(rows:RecordRow[]){const revenue=sum(rows,'revenue'),cost=sum(rows,'cost'),orders=sum(rows,'orders'),visits=sum(rows,'visits');return {revenue,cost,profit:revenue-cost,orders,visits,margin:revenue?100*(revenue-cost)/revenue:null,conversion:visits?100*orders/visits:null,averageOrder:orders?revenue/orders:null}}
export function anomalies(rows:RecordRow[],metric:Metric,threshold:number){const vals=rows.map(r=>value(r,metric));if(vals.length<3)return [];const mean=vals.reduce((s,v)=>s+v,0)/vals.length,sd=Math.sqrt(vals.reduce((s,v)=>s+(v-mean)**2,0)/vals.length);if(!sd)return [];return rows.map((r,i)=>({row:r,z:(vals[i]-mean)/sd})).filter(x=>Math.abs(x.z)>=threshold).sort((a,b)=>Math.abs(b.z)-Math.abs(a.z))}
