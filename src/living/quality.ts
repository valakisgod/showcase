export type Quality='lite'|'balanced'|'ultra';
export function lower(q:Quality):Quality{return q==='ultra'?'balanced':'lite'}
export function initialQuality(reduced:boolean,saveData:boolean,cores:number):Quality{return reduced||saveData||cores<=4?'lite':cores>=8?'ultra':'balanced'}
