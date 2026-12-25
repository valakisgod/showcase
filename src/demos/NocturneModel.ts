export const works=[
{id:'reliquary',en:'The Obsidian Reliquary',fa:'یادگار ابسیدین',palette:['#0e0b14','#c6a37c','#64415c']},
{id:'vesper',en:'Vesper Cathedral',fa:'کلیسای شامگاه',palette:['#0a1119','#91c5cf','#3a526e']},
{id:'threnody',en:'Threnody of Stars',fa:'مرثیه ستارگان',palette:['#170d19','#d3a6bb','#6e365c']},
{id:'solstice',en:'The Last Solstice',fa:'آخرین انقلاب خورشیدی',palette:['#16100c','#e3bd78','#82563d']}
] as const;
export type WorkId=typeof works[number]['id'];
export type Composition={work:WorkId;light:number;angle:number;depth:number;layers:[boolean,boolean,boolean];motion:boolean};
export const initialComposition=(work:WorkId='reliquary'):Composition=>({work,light:65,angle:0,depth:50,layers:[true,true,true],motion:true});
export function validComposition(c:Composition){return works.some(w=>w.id===c.work)&&Number.isFinite(c.light)&&c.light>=0&&c.light<=100&&Number.isFinite(c.angle)&&c.angle>=-180&&c.angle<=180&&Number.isFinite(c.depth)&&c.depth>=0&&c.depth<=100&&Array.isArray(c.layers)&&c.layers.length===3&&c.layers.every(x=>typeof x==='boolean')&&c.layers.some(Boolean)&&typeof c.motion==='boolean'}
export function changeComposition(c:Composition,patch:Partial<Composition>){const next={...c,...patch};return validComposition(next)?{...next,layers:[...next.layers] as Composition['layers']}:c}
export type Edition={id:number;composition:Composition};
export function captureEdition(editions:Edition[],id:number,c:Composition){if(editions.length>=6||!Number.isSafeInteger(id)||id<1||editions.some(e=>e.id===id)||!validComposition(c))return editions;return [...editions,{id,composition:{...c,layers:[...c.layers] as Composition['layers']}}]}
export function exhibitionRoute(ids:WorkId[]){return [...new Set(ids.filter(id=>works.some(w=>w.id===id)))].slice(0,works.length)}
