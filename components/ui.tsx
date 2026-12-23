'use client';
import React from 'react';
export async function api<T=any>(path:string,body?:unknown,method?:string):Promise<T>{return (window as any).__anaApi(path,body,method);}
export function asset(url:string):string{return (window as any).__anaAsset(url);}
export async function downloadPdf(id:string){await (window as any).__anaPdf(id);}
export const errorText=(e:unknown)=>e instanceof Error?e.message:'Ocurrió un problema. Vuelve a intentarlo.';
export function Icon({name,size=20}:{name:string;size?:number}){
 const paths:Record<string,React.ReactNode>={
  bag:<><path d="M6 7h12l2 14H4L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></>,
  sun:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
  moon:<path d="M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13Z"/>,
  user:<><circle cx="12" cy="8" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/></>,
  chevron:<path d="m8 5 7 7-7 7"/>,down:<path d="m5 9 7 7 7-7"/>,
  arrow:<><path d="M4 12h16m-6-6 6 6-6 6"/></>,back:<><path d="M20 12H4m6-6-6 6 6 6"/></>,
  plus:<path d="M12 5v14M5 12h14"/>,minus:<path d="M5 12h14"/>,close:<path d="m6 6 12 12M6 18 18 6"/>,
  check:<path d="m4 12 5 5L20 6"/>,grid:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  pin:<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
  gift:<><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8S5 8 5 4c0-3 7-3 7 4Zm0 0s7 0 7-4c0-3-7-3-7 4Z"/></>,
  lock:<><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/><path d="M12 14v3"/></>,
  truck:<><path d="M2 5h12v12H2zM14 9h4l4 4v4h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  store:<><path d="M3 10h18L19 3H5l-2 7Zm1 0v11h16V10M9 21v-8h6v8"/></>,
  play:<path d="m8 5 12 7-12 7Z"/>,pause:<path d="M9 5v14M15 5v14"/>,
  menu:<path d="M4 6h16M4 12h16M4 18h16"/>,trash:<><path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></>,
  download:<><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></>,
  wheat:<><path d="m5 21 14-18M8 17C3 15 4 11 4 11c6 0 6 3 4 6Zm4-5c-5-2-4-6-4-6 6 0 6 3 4 6Zm1 0c0-5 5-6 5-6 2 5-1 7-5 6Zm-4 5c0-5 5-6 5-6 2 5-1 7-5 6Z"/></>,
  heart:<path d="M20 5a5 5 0 0 0-8 1 5 5 0 0 0-8-1c-4 4 2 11 8 15 6-4 12-11 8-15Z"/>,
  clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/></>,edit:<><path d="m16 3 5 5L9 20l-6 1 1-6L16 3ZM13 6l5 5"/></>,
  search:<><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></>,
  mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></>
 };
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]??paths.grid}</svg>;
}
export type NoticeKind='error'|'success'|'info';
export function notify(message:string,type:NoticeKind='success'){window.dispatchEvent(new CustomEvent('ana:notice',{detail:{message,type}}));}
export class Notice extends React.Component<{children:React.ReactNode;type?:NoticeKind}>{
 announce(){const {children,type='error'}=this.props;if(typeof children==='string'&&children.trim()&&type!=='info')notify(children,type);}
 componentDidMount(){this.announce();}
 componentDidUpdate(prev:Readonly<{children:React.ReactNode;type?:NoticeKind}>){if(prev.children!==this.props.children||prev.type!==this.props.type)this.announce();}
 render(){const {children,type='error'}=this.props;return <div className={`notice ${type}`} role={type==='error'?'alert':'status'}>{children}</div>;}
}
export function Loading(){return <div className="loading" role="status"><span className="spinner"/> Cargando…</div>;}
export function Empty({title,text,children}:{title:string;text:string;children?:React.ReactNode}){return <div className="empty"><Icon name="bag" size={40}/><h2>{title}</h2><p>{text}</p>{children}</div>;}
export const statuses:Record<string,string>={pending:'Pendiente de pago',paid:'Pago confirmado',preparing:'En preparación',ready:'Listo para recoger',out_for_delivery:'En camino',completed:'Entregado',cancelled:'Cancelado',refunded:'Reembolsado',review:'En revisión'};
export function Status({status}:{status:string}){return <span className={`status ${status}`}>{statuses[status]??status}</span>;}
export type Navigate=(path:string)=>void;
export function A({href,nav,children,...props}:{href:string;nav:Navigate;children:React.ReactNode}&Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>,'href'>){return <a href={"#"+href} {...props} onClick={e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0&&!props.target){e.preventDefault();nav(href);}}}>{children}</a>;}
export function Field({label,children,hint}:{label:string;children:React.ReactNode;hint?:string}){const simple=React.isValidElement(children)&&typeof children.type==='string'&&['input','select','textarea'].includes(children.type);return simple?<label className="field"><span>{label}</span>{children}{hint&&<small>{hint}</small>}</label>:<div className="field" role="group" aria-label={label}><span>{label}</span>{children}{hint&&<small>{hint}</small>}</div>;}
export function Button({busy,children,...props}:React.ButtonHTMLAttributes<HTMLButtonElement>&{busy?:boolean}){return <button {...props} disabled={busy||props.disabled} aria-busy={busy||undefined}>{busy?<><span className="spinner"/> Procesando…</>:children}</button>;}
export class Modal extends React.Component<{title:string;close:()=>void;children:React.ReactNode}> {
 ref=React.createRef<HTMLDialogElement>();
 componentDidMount(){this.ref.current?.showModal();}
 componentWillUnmount(){this.ref.current?.close();}
 render(){return <dialog ref={this.ref} className="modal" onCancel={e=>{e.preventDefault();this.props.close();}} onClick={e=>{if(e.target===e.currentTarget)this.props.close();}}><div className="modal-inner"><div className="section-heading"><h2>{this.props.title}</h2><button className="icon-button" onClick={this.props.close} aria-label="Cerrar"><Icon name="close"/></button></div>{this.props.children}</div></dialog>;}
}
export class ProductImage extends React.Component<{src:string;alt:string;className?:string},{failed:boolean}>{
 state={failed:false};componentDidUpdate(p:Readonly<{src:string}>){if(p.src!==this.props.src&&this.state.failed)this.setState({failed:false});}
 render(){return this.props.src&&!this.state.failed?<img className={this.props.className??'product-image'} src={asset(this.props.src)} alt={this.props.alt} loading="lazy" decoding="async" onError={()=>this.setState({failed:true})}/>:<div className="image-missing"><Icon name="wheat" size={40}/><span>Imagen por añadir</span></div>;}
}
