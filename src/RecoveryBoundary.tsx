import {Component,type ReactNode,type ErrorInfo} from 'react';
type Props={children:ReactNode;fa?:boolean;onExit?:()=>void;scope:string};
export class RecoveryBoundary extends Component<Props,{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(error:Error,info:ErrorInfo){console.error('[SHOWCASE recovery]',this.props.scope,error,info.componentStack)}
 render(){if(!this.state.failed)return this.props.children;
 const fa=this.props.fa??document.documentElement.lang==='fa';
 return <section role="alert" style={{padding:24,border:'1px solid #79639c',borderRadius:12,background:'#100b19',color:'#fff'}}><h2>{fa?'خطا در نمایش این بخش':'This section could not be displayed'}</h2><p>{fa?'می‌توانید بدون بارگذاری مجدد سایت به بخش قبلی برگردید.':'You can return to the previous section without reloading the site.'}</p><button onClick={()=>{if(this.props.onExit)this.props.onExit();else this.setState({failed:false})}}>{this.props.onExit?(fa?'بازگشت':'Return'):(fa?'تلاش مجدد':'Try again')}</button>{!this.props.onExit&&<button onClick={()=>location.reload()}>{fa?'بارگذاری مجدد':'Reload'}</button>}</section>
 }
}
