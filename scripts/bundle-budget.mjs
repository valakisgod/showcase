import {readdirSync,readFileSync} from 'node:fs';import {join} from 'node:path';import {gzipSync} from 'node:zlib';
const root='dist/assets';const files=readdirSync(root).filter(n=>/\.(js|css)$/.test(n)).map(name=>{const b=readFileSync(join(root,name));return {name,raw:b.length,gzip:gzipSync(b).length}});const entry=files.filter(f=>/^index-.*\.(js|css)$/.test(f.name));const sum=(a)=>a.reduce((n,f)=>n+f.gzip,0);const checks=[['entry gzip',sum(entry),100*1024],['all JS/CSS gzip',sum(files),200*1024],['largest JS/CSS chunk',Math.max(0,...files.map(f=>f.gzip)),100*1024]];console.table(files);console.table(checks.map(([metric,bytes,limit])=>({metric,bytes,limit,pass:bytes<=limit})));if(!entry.some(f=>f.name.endsWith('.js'))||files.length<13||checks.some(([,n,l])=>n>l))process.exitCode=1;

// Include public and emitted visual assets, even when outside dist/assets.
const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):e.isFile()?[join(dir,e.name)]:[]);
const visuals=walk('dist').filter(p=>/\.(svg|png|jpe?g|webp|avif|gif|ico|mp4|webm|woff2?)$/i.test(p)).map(name=>({name,bytes:readFileSync(name).length}));
const visualChecks=[['all visual assets raw',visuals.reduce((n,f)=>n+f.bytes,0),512*1024],['largest visual asset raw',Math.max(0,...visuals.map(f=>f.bytes)),128*1024]];
console.table(visuals);console.table(visualChecks.map(([metric,bytes,limit])=>({metric,bytes,limit,pass:bytes<=limit})));if(visualChecks.some(([,n,l])=>n>l)||visuals.filter(f=>/exhibits[\\/].*\.svg$/.test(f.name)).length!==12)process.exitCode=1;
