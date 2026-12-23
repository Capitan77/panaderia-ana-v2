'use client';
import React from 'react';
import type {Bootstrap,Section,Mode,Product,Variant} from '@/lib/types';
import {money} from '@/lib/domain/money.mjs';
import {Icon,A,Modal,ProductImage,Empty,asset,type Navigate} from './ui';
export class Carousel extends React.Component<{data:Bootstrap;section:Section|'historia';nav:Navigate},{index:number;paused:boolean}>{
 state={index:0,paused:false};timer?:ReturnType<typeof setInterval>;
 motion?:MediaQueryList;
 hovered=false;
 get banners(){return this.props.data.banners.filter(b=>b.section==='all'||b.section===this.props.section);}
 componentDidMount(){this.motion=window.matchMedia('(prefers-reduced-motion: reduce)');this.setState({paused:this.motion.matches},this.restart);this.motion.addEventListener('change',this.motionChanged);}
 componentWillUnmount(){clearInterval(this.timer);this.motion?.removeEventListener('change',this.motionChanged);}
 motionChanged=(e:MediaQueryListEvent)=>this.setState({paused:e.matches},this.restart);
 restart=()=>{clearInterval(this.timer);if(!this.state.paused)this.timer=setInterval(()=>{if(!this.hovered&&!document.hidden&&this.banners.length>1)this.setState(s=>({index:(s.index+1)%this.banners.length}));},7000);};
 select=(index:number)=>this.setState({index},this.restart);
 toggle=()=>this.setState(s=>({paused:!s.paused}),this.restart);
 render(){const b=this.banners[this.state.index%Math.max(1,this.banners.length)];const history=this.props.section==='historia', imageOnly=Boolean(b?.image_only&&b?.image_url&&!history);
 return <section className={`hero ${history?'history-hero':''} ${b?.image_url?'hero-with-photo':''} ${imageOnly?'hero-image-only':''}`} aria-roledescription="carrusel" aria-label="Novedades de la panadería" onMouseEnter={()=>{this.hovered=true;}} onMouseLeave={()=>{this.hovered=false;this.restart();}}>
 {b?.image_url&&(imageOnly?<A className="hero-art-link" nav={this.props.nav} href={b.href}><img key={b.id} className="hero-photo" src={asset(b.image_url)} alt={b.title} fetchPriority="high"/></A>:<img key={b.id} className="hero-photo" src={asset(b.image_url)} alt="" fetchPriority="high"/>)}{!imageOnly&&<div className="hero-shade"/>}
 {!imageOnly&&<div key={b?.id??this.props.section} className="hero-content"><span className="eyebrow">PANADERÍA ANA · HECHO PARA COMPARTIR</span><h1>{history?'Nuestra historia':b?.title??(this.props.section==='coleccion'?'Un poquito de Ana, contigo.':'El gusto de volver a casa.')}</h1><p>{history?'Un nombre que nos inspira. Una mesa que nos reúne.':b?.subtitle??this.props.data.settings.tagline}</p>{!history&&<A className="hero-link" nav={this.props.nav} href={b?.href??'/carta'}>{b?.cta_label??'Explorar la carta'}<Icon name="arrow"/></A>}</div>}
 {!b?.image_url&&<div className="hero-mark"><img src={asset('/brand/mark.png')} alt=""/></div>}
 {this.banners.length>1&&<div className="carousel-controls"><button type="button" className="carousel-step" aria-label="Anuncio anterior" onClick={()=>this.select((this.state.index+this.banners.length-1)%this.banners.length)}>‹</button><div>{this.banners.map((x,i)=><button key={x.id} className={i===this.state.index?'dot selected':'dot'} onClick={()=>this.select(i)} aria-label={`Ver anuncio ${i+1}`} aria-current={i===this.state.index?true:undefined}/>)}</div><button type="button" className="carousel-step" aria-label="Siguiente anuncio" onClick={()=>this.select((this.state.index+1)%this.banners.length)}>›</button><button type="button" className="carousel-step carousel-playback" aria-label={this.state.paused?'Reanudar carrusel':'Detener carrusel'} onClick={this.toggle}><Icon name={this.state.paused?'play':'pause'} size={14}/></button></div>}
 </section>;
 }
}
interface Props {data:Bootstrap;section:Section;mode:Mode;nav:Navigate;exitMode:()=>void;add:(variant:Variant)=>void}
export class Catalog extends React.Component<Props,{open:boolean;category:string;search:string;selected:Product|null;variant:string}>{
 state={open:false,category:'',search:'',selected:null as Product|null,variant:''};
 categoryPanel=React.createRef<HTMLElement>();categoryToggle=React.createRef<HTMLButtonElement>();
 componentDidMount(){document.addEventListener('pointerdown',this.closeOutside);document.addEventListener('keydown',this.closeOnEscape);}
 componentWillUnmount(){document.removeEventListener('pointerdown',this.closeOutside);document.removeEventListener('keydown',this.closeOnEscape);}
 closeOutside=(e:PointerEvent)=>{if(this.state.open&&this.categoryPanel.current&&!this.categoryPanel.current.contains(e.target as Node))this.setState({open:false});};
 closeOnEscape=(e:KeyboardEvent)=>{if(e.key==='Escape'&&this.state.open){this.setState({open:false});this.categoryToggle.current?.focus();}};
 selectCategory=(category:string)=>{this.setState({category,open:false},()=>this.categoryToggle.current?.focus({preventScroll:true}));};
 render(){const {data,section,mode,nav,exitMode,add}=this.props;const cats=data.categories.filter(x=>x.section===section);const ids=new Set(cats.map(x=>x.id));const products=data.products.filter(x=>ids.has(x.category_id)&&(!this.state.category||x.category_id===this.state.category)&&x.name.toLocaleLowerCase('es').includes(this.state.search.toLocaleLowerCase('es')));const balance=data.member?.balance??0;
 return <><Carousel data={data} section={section} nav={nav}/><div className="catalog-wrap container">
 {mode==='points'&&<div className="redemption-bar"><div><Icon name="gift"/><span><strong>Modo canje</strong><small>{balance.toLocaleString('es-PE')} puntos disponibles</small></span></div><button className="button secondary" onClick={exitMode}>Volver al modo compra<Icon name="arrow"/></button></div>}
 <div className="catalog-heading"><div><span className="eyebrow">{section==='carta'?'PARA TU MESA':'LLEVA ANA CONTIGO'}</span><h2>{section==='carta'?'Nuestra carta':'Colección de la casa'}</h2></div><label className="search-field"><Icon name="search"/><input aria-label="Buscar productos" placeholder="¿Qué se te antoja?" value={this.state.search} onChange={e=>this.setState({search:e.target.value})}/></label></div>
 <div className={`catalog-layout ${this.state.open?'has-sidebar':''}`}>
 <aside ref={this.categoryPanel} className="category-panel"><button ref={this.categoryToggle} className="category-toggle" onClick={()=>this.setState({open:!this.state.open})} aria-expanded={this.state.open} aria-controls="category-list"><Icon name="grid"/>{this.state.category?cats.find(c=>c.id===this.state.category)?.name??'Todas las categorías':'Todas las categorías'}<Icon name={this.state.open?'down':'chevron'}/></button>
 {this.state.open&&<nav id="category-list" aria-label="Categorías"><button className={!this.state.category?'active':''} onClick={()=>this.selectCategory('')}>Ver todo<Icon name="chevron" size={16}/></button>{cats.map(c=><button key={c.id} className={this.state.category===c.id?'active':''} onClick={()=>this.selectCategory(c.id)}>{c.name}<Icon name="chevron" size={16}/></button>)}</nav>}</aside>
 <div className="catalog-results"><p className="result-count">{products.length} productos{this.state.category?` · ${cats.find(c=>c.id===this.state.category)?.name}`:''}</p><div className="product-grid">{products.map(p=>{
 const variants=p.variants.filter(x=>x.active),v=variants[0],available=variants.some(x=>x.stock>0),affordable=mode!=='points'||variants.some(x=>x.points_cost<=balance&&x.stock>0);
 const choose=()=>{if(variants.length===1&&v)add(v);else this.setState({selected:p,variant:variants.find(x=>x.stock>0)?.id??v?.id??''});};
 return <article className="product-card" key={p.id}><button className="product-photo" onClick={()=>this.setState({selected:p,variant:v?.id??''})} aria-label={`Ver ${p.name}`}><ProductImage src={p.image_url} alt={p.image_alt||p.name}/>{!available&&<span className="product-tag">Agotado</span>}</button><div className="product-info"><div className="product-title-row"><h3>{p.name}</h3><span className="product-price">{v?(mode==='points'?`${v.points_cost} pts`:money(v.price_cents)):'—'}</span></div><p className="product-description">{p.description}</p><button className="add-button" onClick={choose} disabled={!available||!affordable}>{!available?'Agotado':!affordable?'Puntos insuficientes':mode==='points'?'Canjear':'Agregar'}{available&&affordable&&<Icon name="plus" size={17}/>}</button></div></article>;
 })}</div>{!products.length&&<Empty title="No encontramos productos" text={this.state.search?'Prueba con otro nombre o categoría.':'Consulta más adelante las novedades de nuestra carta.'}/>}</div></div></div>
 {this.state.selected&&<Modal title={this.state.selected.name} close={()=>this.setState({selected:null})}><div className="product-detail"><div className="product-photo"><ProductImage src={this.state.selected.image_url} alt={this.state.selected.name}/></div><div><p>{this.state.selected.description}</p>{this.state.selected.allergens&&<p className="small muted"><strong>Ingredientes y alérgenos:</strong> {this.state.selected.allergens}</p>}<label className="field"><span>Presentación</span><select value={this.state.variant} onChange={e=>this.setState({variant:e.target.value})}>{this.state.selected.variants.map(v=><option key={v.id} value={v.id} disabled={!v.stock}>{v.label} · {mode==='points'?`${v.points_cost} puntos`:money(v.price_cents)}{!v.stock?' · Agotado':''}</option>)}</select></label><button className="button" disabled={!this.state.selected.variants.some(v=>v.id===this.state.variant&&v.stock>0&&(mode==='money'||v.points_cost<=balance))} onClick={()=>{const v=this.state.selected?.variants.find(x=>x.id===this.state.variant);if(v){add(v);this.setState({selected:null});}}}>{mode==='points'?'Añadir al canje':'Agregar al carrito'}<Icon name="plus"/></button></div></div></Modal>}
 </>;
 }
}
