import {useEffect,useRef,useState} from 'react';
// This is a publishable browser key, not a server secret.
const endpoint='https://tsxytjyoojohrtemtnvk.supabase.co/functions/v1/showcase-likes';
const publishableKey="sb_publishable_y1dhl9FQHGfcmLU07Dc7hQ_J1C-4VrZ";
type Like={count:number;liked:boolean};
function identity(){try{let id=localStorage.getItem('showcase-like-id');if(!id){id=crypto.randomUUID();localStorage.setItem('showcase-like-id',id)}return id}catch{return null}}
async function request(work:string,id:string,liked?:boolean,signal?:AbortSignal):Promise<Like>{
const response=await fetch(endpoint+'/likes/'+encodeURIComponent(work),{method:liked===undefined?'GET':'PUT',headers:{apikey:publishableKey,'X-Visitor':id,...(liked===undefined?{}:{'Content-Type':'application/json'})},...(liked===undefined?{}:{body:JSON.stringify({liked})}),signal,cache:'no-store'});
if(!response.ok)throw Error('Likes unavailable');
const v=await response.json();if(!Number.isSafeInteger(v?.count)||v.count<0||typeof v.liked!=='boolean')throw Error('Invalid response');return v;
}
export function useLikes(work:string){
const [snapshot,setSnapshot]=useState<{work:string;value:Like}|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(false),[pulse,setPulse]=useState(0);
const generation=useRef(0),revision=useRef(0),lock=useRef(false);
const state=snapshot?.work===work?snapshot.value:null;
useEffect(()=>{const n=++generation.current;lock.current=false;setBusy(false);setSnapshot(null);setError(false);setPulse(0);const id=identity();if(!id){setError(true);return}
const controller=new AbortController();let polling=false;
const refresh=async()=>{if(lock.current||polling||document.hidden)return;polling=true;const rev=revision.current;try{const value=await request(work,id,undefined,controller.signal);if(generation.current===n&&revision.current===rev&&!lock.current){setSnapshot({work,value});setError(false)}}catch{if(generation.current===n&&revision.current===rev&&!controller.signal.aborted)setError(true)}finally{polling=false}};
void refresh();const timer=setInterval(()=>void refresh(),15000);const visible=()=>{if(!document.hidden)void refresh()};document.addEventListener('visibilitychange',visible);
return()=>{controller.abort();clearInterval(timer);document.removeEventListener('visibilitychange',visible);generation.current++}},[work]);
async function toggle(){const id=identity();if(!id||!state||lock.current)return;const n=generation.current,old=state,liked=!old.liked;revision.current++;lock.current=true;setBusy(true);setError(false);setPulse(v=>v+1);setSnapshot({work,value:{liked,count:Math.max(0,old.count+(liked?1:-1))}});try{const value=await request(work,id,liked);if(generation.current===n)setSnapshot({work,value})}catch{if(generation.current===n){setSnapshot({work,value:old});setError(true)}}finally{if(generation.current===n){lock.current=false;setBusy(false)}}}
return {state,busy,error,pulse,toggle,available:true};
}
