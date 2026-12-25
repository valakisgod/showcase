export const facilities=[{id:'north',en:'North',fa:'شمال',capacity:48,demand:36,teams:8},{id:'west',en:'West',fa:'غرب',capacity:40,demand:32,teams:7},{id:'east',en:'East',fa:'شرق',capacity:56,demand:42,teams:9},{id:'central',en:'Central',fa:'مرکز',capacity:64,demand:58,teams:10},{id:'south',en:'South',fa:'جنوب',capacity:32,demand:20,teams:6},{id:'coastal',en:'Coastal',fa:'ساحلی',capacity:40,demand:28,teams:7}] as const;
export type Facility={id:string;en:string;fa:string;capacity:number;demand:number;teams:number};
export function seedFacilities():Facility[]{return facilities.map(f=>({...f}))}
export function commandMetrics(rows:Facility[]){return rows.reduce((a,f)=>({capacity:a.capacity+f.capacity,demand:a.demand+f.demand,teams:a.teams+f.teams,unmet:a.unmet+Math.max(0,f.demand-f.capacity),spare:a.spare+Math.max(0,f.capacity-f.demand)}),{capacity:0,demand:0,teams:0,unmet:0,spare:0})}

export type FacilityField='capacity'|'demand'|'teams';
export const limits={capacity:200,demand:300,teams:30} as const;
export function editFacility(rows:Facility[],id:string,field:FacilityField,value:number):Facility[]{if(!Object.prototype.hasOwnProperty.call(limits,field)||!Number.isInteger(value)||value<0||value>limits[field]||!rows.some(f=>f.id===id))return rows;return rows.map(f=>f.id===id?{...f,[field]:value}:f)}
export function facilityMetrics(f:Facility){return {utilization:f.capacity?f.demand/f.capacity*100:null,unmet:Math.max(0,f.demand-f.capacity),spare:Math.max(0,f.capacity-f.demand)}}

export function pressureScenario(rows:Facility[],mode:'surge'|'loss',selected:string):Facility[]{return rows.map(f=>mode==='surge'?{...f,demand:Math.min(limits.demand,Math.round(f.demand*1.3))}:f.id===selected?{...f,capacity:Math.round(f.capacity*.6)}:f)}

export type TransferResource='capacity'|'teams';
export function transferResource(rows:Facility[],source:string,destination:string,resource:TransferResource,amount:number):Facility[]{const a=rows.find(f=>f.id===source),b=rows.find(f=>f.id===destination);if(!a||!b||source===destination||(resource!=='capacity'&&resource!=='teams')||!Number.isInteger(amount)||amount<=0||amount>a[resource]||b[resource]+amount>limits[resource])return rows;return rows.map(f=>f.id===source?{...f,[resource]:f[resource]-amount}:f.id===destination?{...f,[resource]:f[resource]+amount}:f)}
