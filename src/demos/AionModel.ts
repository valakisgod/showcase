export const specialists=['a','b','c'] as const;
export const rooms=['r1','r2'] as const;
export type Booking={id:string;day:number;start:number;duration:number;specialist:string;room:string;equipment:boolean};
export const seedBookings=():Booking[]=>[{id:'b1',day:0,start:0,duration:4,specialist:'a',room:'r1',equipment:true},{id:'b2',day:0,start:4,duration:3,specialist:'b',room:'r2',equipment:true},{id:'b3',day:0,start:8,duration:4,specialist:'a',room:'r1',equipment:false}];
export const slots=48; // 15-minute units, 08:00–20:00
export function valid(b:Booking){return !!b.id&&Number.isInteger(b.day)&&b.day>=0&&b.day<7&&Number.isInteger(b.start)&&b.start>=0&&Number.isInteger(b.duration)&&b.duration>=1&&b.duration<=8&&b.start+b.duration<=slots&&specialists.some(s=>s===b.specialist)&&rooms.some(r=>r===b.room)&&typeof b.equipment==='boolean'}
export function conflicts(a:Booking,b:Booking){return a.id!==b.id&&a.day===b.day&&a.start<b.start+b.duration&&b.start<a.start+a.duration&&(a.specialist===b.specialist||a.room===b.room||(a.equipment&&b.equipment))}
export function place(rows:Booking[],candidate:Booking){if(!valid(candidate)||rows.some(b=>conflicts(b,candidate))||(!rows.some(b=>b.id===candidate.id)&&rows.length>=120))return rows;return [...rows.filter(b=>b.id!==candidate.id),{...candidate}]}
export function remove(rows:Booking[],id:string){return rows.filter(b=>b.id!==id)}
export function earliest(rows:Booking[],candidate:Booking){if(!Number.isInteger(candidate.start)||!valid({...candidate,start:0}))return null;for(let start=Math.max(0,candidate.start);start+candidate.duration<=slots;start++){const b={...candidate,start};if(valid(b)&&!rows.some(r=>conflicts(r,b)))return b}return null}
export function metrics(rows:Booking[],day:number){const list=rows.filter(b=>b.day===day);let collisions=0;list.forEach((b,i)=>list.slice(i+1).forEach(c=>{if(conflicts(b,c))collisions++}));return {bookings:list.length,minutes:list.reduce((s,b)=>s+b.duration*15,0),specialistUtilization:list.reduce((s,b)=>s+b.duration,0)/(slots*specialists.length)*100,collisions}}

export type Disruption={day:number;resource:string;start:number;duration:number};
export function affected(b:Booking,d:Disruption){return b.day===d.day&&b.start<d.start+d.duration&&d.start<b.start+b.duration&&(b.specialist===d.resource||b.room===d.resource||(d.resource==='equipment'&&b.equipment))}
export function simulateDisruption(rows:Booking[],d:Disruption){
 const impacted=rows.filter(b=>affected(b,d)).sort((a,b)=>a.start-b.start||a.id.localeCompare(b.id));let proposed=rows.filter(b=>!affected(b,d));const moves:{before:Booking;after:Booking|null}[]=[];
 for(const b of impacted){let after:Booking|null=null;for(let start=b.start;start+b.duration<=slots;start++){const candidate={...b,start};if(valid(candidate)&&!affected(candidate,d)&&!proposed.some(r=>conflicts(r,candidate))){after=candidate;break}}if(after)proposed=[...proposed,after];moves.push({before:b,after})}
 return {moves,proposed,affectedCount:impacted.length,unresolved:moves.filter(m=>!m.after).length,delayMinutes:moves.reduce((sum,m)=>sum+(m.after?(m.after.start-m.before.start)*15:0),0)}
}

export function optimizeDay(rows:Booking[],day:number,maxAdvance:number){
 const limit=Number.isFinite(maxAdvance)?Math.max(0,Math.min(slots,Math.floor(maxAdvance))):0;
 let proposed=rows.slice();const moves:{before:Booking;after:Booking}[]=[];
 for(const b of rows.filter(b=>b.day===day).sort((a,b)=>a.start-b.start||a.id.localeCompare(b.id))){
 for(let start=Math.max(0,b.start-limit);start<b.start;start++){const candidate={...b,start};const next=place(proposed,candidate);if(next!==proposed){proposed=next;moves.push({before:b,after:candidate});break}}
 }
 const span=(r:Booking[])=>{const a=r.filter(b=>b.day===day);return a.length?Math.max(...a.map(b=>b.start+b.duration))-Math.min(...a.map(b=>b.start)):0};
 return {proposed,moves,advancedMinutes:moves.reduce((s,m)=>s+(m.before.start-m.after.start)*15,0),spanSavedMinutes:(span(rows)-span(proposed))*15};
}
