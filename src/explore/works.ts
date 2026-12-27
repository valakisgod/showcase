export const works=[
{id:'hello',name:'Hello, Stranger',fa:'سلام، غریبه',genre:'Fantasy',genreFa:'فانتزی',seconds:12},
{id:'death',name:'Death Is Waiting',fa:'مرگ منتظر است',genre:'Dark',genreFa:'تاریک',seconds:15},
{id:'planet',name:'Little God',fa:'خدای کوچک',genre:'Fantasy',genreFa:'فانتزی',seconds:20},
{id:'monday',name:'Monday Forever',fa:'دوشنبه ابدی',genre:'Comedy',genreFa:'طنز',seconds:10},
{id:'eye',name:'The Eye',fa:'چشم',genre:'Surreal',genreFa:'سوررئال',seconds:15},
{id:'chess',name:'Checkmate',fa:'کیش و مات',genre:'Dark',genreFa:'تاریک',seconds:20},
{id:'door',name:'The Last Door',fa:'آخرین در',genre:'Dark',genreFa:'تاریک',seconds:20},
{id:'flowers',name:'Death Sells Flowers',fa:'مرگ گل می‌فروشد',genre:'Comedy',genreFa:'طنز',seconds:15},
{id:'god',name:'The Sleeping God',fa:'خدای خفته',genre:'Fantasy',genreFa:'فانتزی',seconds:25},
{id:'time',name:'Broken Time',fa:'زمان شکسته',genre:'Surreal',genreFa:'سوررئال',seconds:20},
{id:'gravity',name:'Gravity Is a Lie',fa:'جاذبه یک دروغ است',genre:'Surreal',genreFa:'سوررئال',seconds:20},
{id:'room',name:'The Infinite Room',fa:'اتاق بی‌نهایت',genre:'Surreal',genreFa:'سوررئال',seconds:25},
{id:'dojutsu',name:'Dojutsu: Awakening',fa:'دوجوتسو: بیداری',genre:'Fantasy',genreFa:'فانتزی',seconds:18},
{id:'mangekyo',name:'Mangekyo: The Cursed Eyes',fa:'مانگکیو: چشمان نفرین‌شده',genre:'Fantasy',genreFa:'فانتزی',seconds:25},
{id:'eraser',name:"God's Eraser",fa:'پاک‌کن خدا',genre:'Surreal',genreFa:'سوررئال',seconds:25},
{id:'shadow',name:'The Shadow Revolt',fa:'شورش سایه',genre:'Comedy',genreFa:'طنز',seconds:20},
{id:'puppet',name:'The Puppet Master',fa:'عروسک‌گردان',genre:'Dark',genreFa:'تاریک',seconds:25},
{id:'moon',name:'The Moon Thief',fa:'دزد ماه',genre:'Fantasy',genreFa:'فانتزی',seconds:25},
{id:'folder',name:'The World Folder',fa:'جهان تاشونده',genre:'Surreal',genreFa:'سوررئال',seconds:25},
{id:'light',name:'The Last Light',fa:'آخرین نور',genre:'Fantasy',genreFa:'فانتزی',seconds:25},
{id:'memory',name:'The Memory Garden',fa:'باغ خاطرات',genre:'Fantasy',genreFa:'فانتزی',seconds:25},
{id:'auction',name:'The Soul Auction',fa:'حراج روح‌ها',genre:'Dark',genreFa:'تاریک',seconds:25},
{id:'chance',name:'The God of Chance',fa:'خدای احتمالات',genre:'Surreal',genreFa:'سوررئال',seconds:25},
{id:'prisoner',name:'The Prisoner of Time',fa:'زندانی زمان',genre:'Dark',genreFa:'تاریک',seconds:25},
{id:'painter',name:'The Painter of Reality',fa:'نقاش واقعیت',genre:'Fantasy',genreFa:'فانتزی',seconds:25}
] as const;
export type Work=typeof works[number];
export function nextWork(index:number,count:number,chaos:boolean,random=Math.random){if(count<2)return 0;return chaos?(index+1+Math.min(count-2,Math.floor(random()*(count-1))))%count:(index+1)%count}
