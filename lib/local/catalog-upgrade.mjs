import {seed} from './seed.mjs';
const oldNames={p1:'Croissant de mantequilla',p2:'Pan artesanal',p3:'Baguette',p4:'Pan integral',p5:'Brownie',p6:'Cheesecake',p7:'Café latte',p8:'Chocolate caliente',p9:'Taza Ana',p10:'Vaso Ana',p11:'Termo Ana',p12:'Gorra Ana',p13:'Polo Ana',p14:'Bolsa de tela Ana'};
/** One-time migration: keep existing users, orders, ledger, stock, prices and manually edited content. */
export function upgradeCatalog(s){const fresh=seed();const oldIds=new Set(Object.keys(oldNames));
 for(const c of fresh.categories)if(!s.categories.some(x=>x.id===c.id||x.name.toLowerCase()===c.name.toLowerCase()&&x.section===c.section))s.categories.push(c);
 for(const prod of fresh.products){const old=s.products.find(x=>x.id===prod.id);const variant=fresh.variants.find(x=>x.product_id===prod.id);if(old){if(oldNames[old.id]===old.name&&old.version===1&&old.active!==false&&['','/images/croissant.jpg','/images/pan.jpg'].includes(old.image_url??'')){old.image_url=prod.image_url;old.image_alt=prod.image_alt;if(old.id==='p14'&&s.categories.some(c=>c.id==='bolsa'))old.category_id='bolsa';old.version++;}continue;}
  if(oldIds.has(prod.id))continue; // never recreate an old product that was removed
  if(s.products.some(x=>x.slug===prod.slug)||s.variants.some(x=>x.id===variant.id||x.sku===variant.sku)||!s.categories.some(c=>c.id===prod.category_id&&c.active!==false))continue;s.products.push(prod);s.variants.push(variant);
 }
 for(const old of s.products)if(['p6','p7','p8'].includes(old.id)&&old.version===1&&old.name===oldNames[old.id]&&!old.image_url&&old.active!==false){old.active=false;old.version++;}
 for(const banner of fresh.banners){const old=s.banners.find(x=>x.id===banner.id);if(old){if(old.version===1&&!old.image_url&&old.active!==false){Object.assign(old,banner,{version:2});}}else if(!['b0','b1','b2'].includes(banner.id))s.banners.push(banner);}
 const page=s.pages.find(x=>x.id==='historia');if(page?.version===1){const next=fresh.pages.find(x=>x.id==='historia');for(const b of page.blocks){const n=next.blocks.find(x=>x.title===b.title);if(!b.image_url&&n?.image_url)b.image_url=n.image_url;}page.version++;}
 return s;
}
