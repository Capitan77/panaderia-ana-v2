/* Runtime compartido. GitHub Pages: persistencia en el navegador. PC: API SQLite. */
(()=>{
 const bootStart=performance.now();
 const splash=document.getElementById('ana-splash');
 const root=document.getElementById('root');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 try{const theme=localStorage.getItem('ana-local-v2-theme:'+location.pathname)??(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=theme==='dark'?'dark':'light';}catch{}
 function finishSplash(){const delay=reduced?0:Math.max(0,950-(performance.now()-bootStart));setTimeout(()=>{splash?.classList.add('splash-leaving');root?.removeAttribute('inert');setTimeout(()=>splash?.remove(),reduced?0:320);},delay);}
 const original=React.createElement;
 window.React=Object.assign({},React,{createRef:()=>({current:null}),Fragment:p=>p.children});
 React.createElement=function(type,props,...children){if(props&&props.ref&&typeof props.ref==='object'){const ref=props.ref;props=Object.assign({},props,{ref:x=>{ref.current=x;}});}return original(type,props,...children);};
 const portfolio=document.querySelector('meta[name="ana-runtime"]').content!=='local';window.__ANA_PORTFOLIO=portfolio;
 const {upgradeCatalog}=__require('lib/local/catalog-upgrade'),{seed}=__require('lib/local/seed'),{handle}=__require('lib/local/engine'),{receiptPdf}=__require('lib/local/pdf');
 const prefix='ana-portfolio-v2:'+location.pathname.replace(/index\.html$/,'');
 function read(){const raw=localStorage.getItem(prefix+':data');if(!raw)return seed();const data=JSON.parse(raw);if(!localStorage.getItem(prefix+':catalog-v3')){upgradeCatalog(data);localStorage.setItem(prefix+':data',JSON.stringify(data));localStorage.setItem(prefix+':catalog-v3','1');}return data;}
 const token=()=>sessionStorage.getItem(prefix+':session');
 const base=new URL('./',location.href.split('#')[0]);
 window.__anaAsset=function(url){if(!url)return '';if(url.startsWith('/media/')){if(!portfolio)return url;return read().media.find(x=>x.url===url)?.data??'';}if(url.startsWith('/brand/')||url.startsWith('/images/'))return new URL(url.slice(1),base).href;return '';};
 let queue=Promise.resolve();
 async function browserRequest(path,body,method){const s=read();const r=await handle(s,token(),path,method,body,{portfolio:true});if(method!=='GET'){localStorage.setItem(prefix+':data',JSON.stringify(s));localStorage.setItem(prefix+':catalog-v3','1');}if(path.startsWith('auth/')&&Object.hasOwn(r,'token')){if(r.token)sessionStorage.setItem(prefix+':session',r.token);else sessionStorage.removeItem(prefix+':session');delete r.token;}return structuredClone(r);}
 window.__anaApi=async function(path,body,method){method=method??(body===undefined?'GET':'POST');if(portfolio){const run=()=>browserRequest(path,body,method);const task=queue.then(()=>navigator.locks?navigator.locks.request(prefix,run):run());queue=task.catch(()=>{});return task;}const r=await fetch('/api/'+path,{method,credentials:'same-origin',headers:body===undefined?undefined:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)});const data=await r.json();if(!r.ok)throw Object.assign(new Error(data.error),{status:r.status,code:data.code});return data;};
 window.__anaPdf=async id=>{const o=await __anaApi('orders/'+id);let blob;if(portfolio)blob=new Blob([receiptPdf(o)],{type:'application/pdf'});else{const r=await fetch('/api/orders/'+id+'/pdf');if(!r.ok)throw new Error('No se pudo descargar el comprobante.');blob=await r.blob();}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=o.code+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);};
 (async()=>{try{const data=await __anaApi('bootstrap');const {ShopApp}=__require('components/ShopApp');ReactDOM.render(React.createElement(ShopApp,{initial:data,path:location.hash.startsWith('#/')?location.hash.slice(1):'/carta'}),document.getElementById('root'));}catch(e){const el=document.getElementById('root');el.textContent='No se pudo abrir Panadería Ana: '+e.message;}finally{finishSplash();}})();
})();
