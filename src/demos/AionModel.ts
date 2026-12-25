export const specialists=['a','b','c'] as const;
export const rooms=['r1','r2'] as const;
export type Booking={id:string;day:number;start:number;duration:number;specialist:string;room:string;equipment:boolean};
export const seedBookings=():Booking[]=>[{id:'b1',day:0,start:0,duration:4,specialist:'a',room:'r1',equipment:true},{id:'b2',day:0,start:4,duration:3,specialist:'b',room:'r2',equipment:true},{id:'b3',day:0,start:8,duration:4,specialist:'a',room:'r1',equipment:false}];
export const slots=48; // 15-minute units, 08:00–20:00
export function valid(b:Booking){return !!b.id&&Number.isInteger(b.day)&&b.day>=0&&b.day<7&&Number.isInteger(b.start)&&b.start>=0&&Number.isInteger(b.duration)&&b.duration>=1&&b.duration<=8&&b.start+b.duration<=slots&&specialists.some(s=>s===b.specialist)&&rooms.some(r=>r===b.room)&&typeof b.equipment==='boolean'}
export function conflicts(a:Booking,b:Booking){return a.id!==b.id&&a.day===b.day&&a.start<b.start+b.duration&&b.start<a.start+a.duration&&(a.specialist===b.specialist||a.room===b.room||(a.equipment&&b.equipment))}
export function place(rows:Booking[],candidate:Booking){if(!valid(candidate)||rows.some(b=>conflicts(b,candidate))||(!rows.some(b=>b.id===candidate.id)&&rows.length>=120))return rows;return [...rows.filter(b=>b.id!==candidate.id),{...candidate}]}
export function remove(rows:Booking[],id:string){return rows.filter(b=>b.id!==id)}
export function earliest(rows:Booking[],candidate:Booking){for(let start=Math.max(0,candidate.start);start+candidate.duration<=slots;start++){const b={...candidate,start};if(valid(b)&&!rows.some(r=>conflicts(r,b)))return b}return null}
export function metrics(rows:Booking[],day:number){const list=rows.filter(b=>b.day===day);let collisions=0;list.forEach((b,i)=>list.slice(i+1).forEach(c=>{if(conflicts(b,c))collisions++}));return {bookings:list.length,minutes:list.reduce((s,b)=>s+b.duration*15,0),specialistUtilization:list.reduce((s,b)=>s+b.duration,0)/(slots*specialists.length)*100,collisions}}
