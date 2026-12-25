import {readdirSync,readFileSync} from 'node:fs';import {join} from 'node:path';import {gzipSync} from 'node:zlib';
const registry=JSON.parse(readFileSync('src/showroom/registry.json','utf8'));
const manifest=JSON.parse(readFileSync('dist/.vite/manifest.json','utf8'));
const files=readdirSync('dist/assets').filter(n=>/\.(js|css)$/.test(n)).map(name=>{const b=readFileSync(join('dist/assets',name));return {name,raw:b.length,gzip:gzipSync(b).length}});
const sum=a=>a.reduce((n,f)=>n+f.gzip,0);
const bytes=p=>gzipSync(readFileSync(join('dist',p))).length;
function closure(key,seen=new Set(),assets=new Set()){if(seen.has(key))return assets;seen.add(key);const m=manifest[key];if(!m)throw Error('Missing manifest entry: '+key);if(/\.(js|css)$/.test(m.file))assets.add(m.file);for(const p of m.css??[])assets.add(p);for(const p of m.imports??[])closure(p,seen,assets);return assets}
const entries=Object.keys(manifest).filter(k=>manifest[k].isEntry);
if(entries.length!==1)throw Error('Expected exactly one application entry');
const initial=closure(entries[0]);const weight=a=>[...a].reduce((n,p)=>n+bytes(p),0);
const checks=[['entry static dependency gzip',weight(initial),100*1024],['all JS/CSS gzip',sum(files),(100+registry.length*16+32)*1024],['largest JS/CSS chunk',Math.max(0,...files.map(f=>f.gzip)),100*1024]];
const aliases={'titan-forge':'TitanForge',fashion:'Fashion',estate:'Axis',restaurant:'Ember',finance:'Ledger',fitness:'Pulse',analytics:'Nexora',clinic:'Vitalis',corporate:'Monolith',booking:'Tempo',portfolio:'Aura',inventory:'Atlas','nexus-stock':'NexusStock',assistant:'Sentient'};
for(const demo of registry){const name=aliases[demo.id]??demo.id[0].toUpperCase()+demo.id.slice(1);const key='src/demos/'+name+'.tsx';if(!manifest[key]?.isDynamicEntry)throw Error('Missing lazy demo: '+key);const assets=closure(key);if(initial.has(manifest[key].file))throw Error('Demo loaded at startup: '+key);checks.push(['demo '+demo.id+' incremental gzip',weight([...assets].filter(p=>!initial.has(p))),16*1024]);}
for(const [key,m] of Object.entries(manifest)){if(m.isDynamicEntry&&!key.startsWith('src/demos/'))checks.push(['auxiliary '+key,weight([...closure(key)].filter(p=>!initial.has(p))),16*1024]);}
console.table(files);console.table(checks.map(([metric,bytes,limit])=>({metric,bytes,limit,pass:bytes<=limit})));if(checks.some(([,n,l])=>n>l))process.exitCode=1;
// Include public and emitted visual assets, even when outside dist/assets.
const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):e.isFile()?[join(dir,e.name)]:[]);
const visuals=walk('dist').filter(p=>/\.(svg|png|jpe?g|webp|avif|gif|ico|mp4|webm|woff2?)$/i.test(p)).map(name=>({name,bytes:readFileSync(name).length}));
const visualChecks=[['all visual assets raw',visuals.reduce((n,f)=>n+f.bytes,0),512*1024],['largest visual asset raw',Math.max(0,...visuals.map(f=>f.bytes)),128*1024]];
console.table(visuals);console.table(visualChecks.map(([metric,bytes,limit])=>({metric,bytes,limit,pass:bytes<=limit})));if(visualChecks.some(([,n,l])=>n>l)||visuals.filter(f=>/exhibits[\\/].*\.svg$/.test(f.name)).length!==JSON.parse(readFileSync('src/showroom/registry.json','utf8')).length)process.exitCode=1;
