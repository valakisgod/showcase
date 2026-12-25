export type Model='mean'|'moving'|'linear';
export function forecast(values:number[],horizon:number,model:Model):number[]{
 if(!values.length)return [];
 const mean=(a:number[])=>a.reduce((s,v)=>s+v,0)/a.length;
 if(model==='mean')return Array.from({length:horizon},()=>mean(values));
 if(model==='moving'){const a=[...values];for(let i=0;i<horizon;i++)a.push(mean(a.slice(-3)));return a.slice(values.length)}
 const mx=(values.length-1)/2,my=mean(values);let xy=0,xx=0;
 values.forEach((v,i)=>{xy+=(i-mx)*(v-my);xx+=(i-mx)**2});
 const slope=xx?xy/xx:0;
 return Array.from({length:horizon},(_,i)=>Math.max(0,my+slope*(values.length+i-mx)));
}
export function backtest(values:number[],model:Model,holdout:number){
 const split=values.length-holdout;if(split<3||holdout<1)return null;
 const actual=values.slice(split),predicted=forecast(values.slice(0,split),holdout,model);
 const errors=actual.map((v,i)=>v-predicted[i]);
 return {actual,predicted,mae:errors.reduce((s,v)=>s+Math.abs(v),0)/holdout,rmse:Math.sqrt(errors.reduce((s,v)=>s+v*v,0)/holdout)};
}
export const initialHistory=[12400,13800,13200,15100,16800,16200,17900,19300,18500,21100,22400,23800];
