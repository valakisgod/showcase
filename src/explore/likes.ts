import {useEffect,useRef,useState} from 'react';
const endpoint=import.meta.env.VITE_LIKES_API as string|undefined;
type Like={count:number;liked:boolean};
function identity(){try{let id=localStorage.getItem('showcase-like-id');if(!id){id=crypto.randomUUID();localStorage.setItem('showcase-like-id',id)}return id}catch{return null}}
export function useLikes(work:string){
const [state,setState]=useState<Like|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(false),[pulse,setPulse]=useState(0);const token=useRef(0),lock=useRef(false);
useEffect(()=>{const n=++token.current;lock.current=false;setBusy(false);setState(null);setError(false);const id=identity();if(!endpoint||!id)return;const controller=new AbortController();const refresh=()=>{if(lock.current)return;fetch(endpoint+'/likes/'+encodeURIComponent(work),{headers:{'X-Visitor':id},signal:controller.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(v=>{if(token.current===n&&!lock.current)setState(v)}).catch(()=>{if(token.current===n&&!controller.signal.aborted)setError(true)})};refresh();const timer=setInterval(refresh,15000);return()=>{controller.abort();clearInterval(timer);token.current++}},[work]);
async function toggle(){const id=identity();if(!endpoint||!id||!state||lock.current)return;const n=token.current,old=state,liked=!old.liked;lock.current=true;setBusy(true);setError(false);setPulse(p=>p+1);setState({liked,count:Math.max(0,old.count+(liked?1:-1))});try{const r=await fetch(endpoint+'/likes/'+encodeURIComponent(work),{method:'PUT',headers:{'Content-Type':'application/json','X-Visitor':id},body:JSON.stringify({liked})});if(!r.ok)throw Error();const v=await r.json();if(token.current===n)setState(v)}catch{if(token.current===n){setState(old);setError(true)}}finally{if(token.current===n){lock.current=false;setBusy(false)}}}
return {state,busy,error,pulse,toggle,available:!!endpoint};
}
