import {useState} from 'react';
import './nexus-stock.css';
const items=[{en:'Control module',fa:'ماژول کنترل',sku:'NX-001'},{en:'Industrial sensor',fa:'حسگر صنعتی',sku:'NX-002'},{en:'Power unit',fa:'واحد تغذیه',sku:'NX-003'},{en:'Connection kit',fa:'کیت اتصال',sku:'NX-004'}];
type Movement={id:number;index:number;delta:number;at:string};
export function NexusStock({fa}:{fa:boolean}){
 const [language,L]=useState<boolean|null>(null),rtl=language??fa,t=(en:string,ps:string)=>rtl?ps:en;
 const [data,U]=useState<{stock:number[];history:Movement[]}>({stock:[124,8,0,56],history:[]});
 const [query,Q]=useState(''),[filter,F]=useState('all'),[selected,S]=useState(-1),[quantity,V]=useState('1');
 const n=Number(quantity),valid=Number.isSafeInteger(n)&&n>=1&&n<=999;
 const adjust=(index:number,sign:number)=>{if(!valid)return;const at=new Date().toISOString();U(prev=>{const delta=n*sign,next=prev.stock[index]+delta;if(next<0||next>99999)return prev;return {stock:prev.stock.map((v,i)=>i===index?next:v),history:[{id:(prev.history[0]?.id??0)+1,index,delta,at},...prev.history].slice(0,30)}})};
 const metrics=[{label:t('Total units','موجودی کل'),value:data.stock.reduce((a,b)=>a+b,0)},{label:t('Low stock','کمبود'),value:data.stock.filter(x=>x>0&&x<10).length},{label:t('Out of stock','ناموجود'),value:data.stock.filter(x=>x===0).length}];
 const visible=items.map((item,i)=>({item,i})).filter(({item,i})=>[item.en,item.fa,item.sku].some(s=>s.toLowerCase().includes(query.trim().toLowerCase()))&&(filter==='all'||(filter==='low'&&data.stock[i]>0&&data.stock[i]<10)||(filter==='empty'&&data.stock[i]===0)));
 return <article className="nexus-stock" dir={rtl?'rtl':'ltr'} lang={rtl?'fa':'en'}>
 <header><strong>▦ NEXUS STOCK</strong><button onClick={()=>L(!rtl)} aria-label={t('Switch language','تغییر زبان')}>{rtl?'EN':'FA'}</button></header>
 <small>WAREHOUSE / 01</small><h2>{t('Inventory control','مرکز کنترل موجودی')}</h2>
 <div className="ns-metrics">{metrics.map((m,i)=><div key={i}><small>{m.label}</small><strong>{m.value}</strong></div>)}</div>
 <label>{t('Search inventory','جست‌وجوی کالا')}<input value={query} onChange={e=>{Q(e.target.value);S(-1)}} placeholder={t('Name or SKU','نام یا کد کالا')}/></label>
 <div className="ns-filters">{['all','low','empty'].map((f,i)=><button key={f} aria-pressed={filter===f} onClick={()=>{F(f);S(-1)}}>{[t('All','همه'),t('Low','کمبود'),t('Empty','ناموجود')][i]}</button>)}</div>
 {visible.length===0&&<p role="status">{t('No matching items','کالایی یافت نشد')}</p>}
 {visible.map(({item,i})=><section key={item.sku} className="ns-item"><button className="ns-item-head" aria-expanded={selected===i} onClick={()=>{S(selected===i?-1:i);V('1')}}><span><strong>{t(item.en,item.fa)}</strong><small>{item.sku}</small></span><span className={data.stock[i]===0?'empty':data.stock[i]<10?'low':'healthy'}>{data.stock[i]} · {data.stock[i]===0?t('Empty','ناموجود'):data.stock[i]<10?t('Low','کمبود'):t('Ready','موجود')}</span></button>
 {selected===i&&<div className="ns-adjust"><label>{t('Quantity','تعداد')}<input type="number" min="1" max="999" step="1" value={quantity} onChange={e=>V(e.target.value)}/></label><div className="ns-filters"><button disabled={!valid||data.stock[i]<n} onClick={()=>adjust(i,-1)}>− {t('Remove','خروج')}</button><button disabled={!valid||data.stock[i]+n>99999} onClick={()=>adjust(i,1)}>+ {t('Add','ورود')}</button></div></div>}</section>)}
 <section><h3>{t('Recent movements','تاریخچه عملیات')}</h3>{data.history.length===0?<p>{t('No movements yet','هنوز عملیاتی ثبت نشده')}</p>:<div className="ns-history">{data.history.map(h=><div key={h.id}><span>{items[h.index].sku} · {new Date(h.at).toLocaleTimeString(rtl?'fa-IR':'en-GB',{hour:'2-digit',minute:'2-digit'})}</span><strong className={h.delta>0?'healthy':'low'}>{h.delta>0?'+':''}{h.delta}</strong></div>)}</div>}</section>
 <small role="status">{t('Simulation only · local session data','محیط آزمایشی · اطلاعات همین نشست')}</small></article>
}
