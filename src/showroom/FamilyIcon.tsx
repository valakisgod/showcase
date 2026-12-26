import type {CSSProperties,ReactNode} from 'react';

type Family={id:string;art:string;color:string};
const details:Record<string,ReactNode>={
 fashion:<><path className="family-move fashion-stitch" d="M37 24V72M59 24V72" strokeDasharray="2 7"/><path className="family-move fashion-shine" d="M25 42L35 35" /></>,
 estate:<><rect className="family-move estate-window" x="42" y="58" width="12" height="24" rx="1"/><path className="family-move estate-roof" d="M15 40L48 15L81 40"/></>,
 restaurant:<><path className="family-move restaurant-steam" d="M25 12Q18 4 25 -4M42 12Q49 4 42 -4" /><path className="family-move restaurant-glint" d="M77 20L82 14" /></>,
 finance:<><path className="family-move finance-line" d="M17 43L43 25L56 30L80 12" /><circle className="family-move finance-point" cx="80" cy="12" r="3" /></>,
 fitness:<><g className="family-move fitness-lift"><path d="M12 37H23V63H12ZM23 28H34V72H23ZM34 46H62V54H34ZM62 28H73V72H62ZM73 37H84V63H73Z"/></g><path className="family-move fitness-energy" d="M44 38L49 32L47 42L54 37" /></>,
 analytics:<><path className="family-move analytics-trace" d="M22 62L38 42L53 54L78 22"/><circle className="family-move analytics-node" cx="78" cy="22" r="3"/></>,
 clinic:<><path className="family-move clinic-pulse" d="M19 48H34L40 40L46 58L53 36L59 48H77"/></>,
 corporate:<><path className="family-move corporate-latch" d="M42 55H54V65H42Z"/><path className="family-move corporate-signal" d="M42 17L48 11L54 17"/></>,
 booking:<><rect className="family-move booking-date" x="26" y="47" width="19" height="15" rx="2"/><path className="family-move booking-tick" d="M30 54L34 58L41 49"/></>,
 portfolio:<><path className="family-move portfolio-sun" d="M64 31A5 5 0 1 0 64 41A5 5 0 1 0 64 31"/><path className="family-move portfolio-land" d="M20 68L40 42L54 57L65 45L81 65"/></>,
 inventory:<><path className="family-move inventory-route" d="M14 32L48 51L82 32M48 51V87"/><circle className="family-move inventory-package" cx="48" cy="51" r="3"/></>,
 assistant:<><path className="family-move assistant-links" d="M48 15V82M19 32L77 65M77 32L19 65"/><circle className="family-move assistant-core" cx="48" cy="49" r="6"/><circle className="family-move assistant-spark" cx="48" cy="15" r="3"/></>
};
export function FamilyIcon({family}:{family:Family}){
 const style={'--family-ink':family.color} as CSSProperties;
 return <svg viewBox="0 0 96 96" className={'family-art family-art--'+family.id} style={style} aria-hidden="true" focusable="false">
  <circle className="family-ring family-ring-outer" cx="48" cy="48" r="44" stroke={family.color} opacity=".2" fill="none"/>
  <circle className="family-ring family-ring-inner" cx="48" cy="48" r="39" stroke={family.color} opacity=".15" fill="none"/>
  <path className="family-outline" d={family.art} stroke={family.color} strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round"/>
  <g className="family-details" fill="none" stroke={family.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{details[family.id]}</g>
 </svg>;
}
