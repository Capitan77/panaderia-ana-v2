// Datos de ejemplo editables, no corresponden a existencias de un negocio real.
export function seed(){
 const categories=[['pan','Panes','carta'],['post','Postres','carta'],['beb','Bebidas','carta'],['taza','Vasos y tazas','coleccion'],['termo','Termos','coleccion'],['gorra','Gorras','coleccion'],['polo','Polos','coleccion'],['bolsa','Bolsas de tela','coleccion']].map(([id,name,section],position)=>({id,name,section,position,active:true,version:1}));
 const products=[],variants=[];
 const list=[
 ['1','Croissant de mantequilla','pan',5,'Hojaldre dorado y crujiente.','croissant-hd'],
 ['2','Pan artesanal','pan',8,'Corteza crujiente y miga suave.','masa-madre'],
 ['3','Baguette','pan',6,'Pan de corteza dorada.','baguette'],
 ['4','Pan integral','pan',9,'Pan de miga firme y corteza tostada.','centeno'],
 ['5','Brownie','post',8,'Porción de chocolate.','brownie'],
 ['9','Taza Ana','taza',25,'Cerámica color crema con motivo de trigo.','taza-ana'],
 ['10','Vaso Ana','taza',22,'Vaso de colección con ilustración artesanal.','vaso-ana'],
 ['11','Termo Ana','termo',45,'Termo para bebidas.','termo-ana'],
 ['12','Gorra Ana','gorra',35,'Gorra beige con bordado de trigo.','gorra-ana'],
 ['13','Polo Ana','polo',49,'Polo crema con motivo de croissant.','polo-ana'],
 ['14','Bolsa de tela Ana','bolsa',18,'Bolsa reutilizable con ilustración de trigo.','bolsa-ana'],
 ['15','Pan de molde','pan',9.5,'Pan suave y esponjoso para el desayuno.','pan-molde'],
 ['16','Bagel de sésamo','pan',4.5,'Pan circular cubierto de semillas.','bagel'],
 ['17','Brioche trenzado','pan',12,'Miga suave y acabado dorado.','brioche-trenzado'],
 ['18','Ciabatta','pan',7,'Pan de miga aireada y corteza delicada.','ciabatta'],
 ['19','Focaccia','pan',8.5,'Pan italiano con hierbas aromáticas.','focaccia'],
 ['20','Pretzel','pan',5.5,'Lazo de pan tostado con sal.','pretzel'],
 ['21','Pan con aceitunas','pan',11,'Miga aireada con aceitunas.','pan-aceitunas'],
 ['22','Focaccia de romero','pan',10,'Con tomates y romero.','focaccia-romero'],
 ['23','Pan de ajo y queso','pan',7.5,'Pan horneado con ajo y queso.','pan-ajo'],
 ['24','Croissant de almendra','post',8,'Hojaldre con almendras laminadas.','croissant-almendra'],
 ['25','Croissant de chocolate','post',8.5,'Hojaldre con chocolate.','croissant-chocolate'],
 ['26','Croissant de pistacho','post',9.5,'Hojaldre con pistacho triturado.','croissant-pistacho'],
 ['27','Croissant de jamón y queso','pan',10,'Hojaldre relleno de jamón y queso.','croissant-jamon'],
 ['28','Croissant de huevo','pan',9,'Hojaldre con huevo cremoso.','croissant-huevo'],
 ['29','Roll de canela y limón','post',7,'Roll con glaseado cítrico.','roll-limon'],
 ['30','Roll de coco y almendra','post',8,'Roll con coco y almendras.','roll-coco'],
 ['31','Roll de caramelo','post',8,'Roll con caramelo y nueces.','roll-caramelo'],
 ['32','Roll de canela chai','post',7.5,'Roll con especias y glaseado.','roll-chai'],
 ['33','Roll de chocolate','post',8.5,'Roll con chocolate y trocitos de cacao.','roll-chocolate'],
 ['34','Roll de fresa','post',8,'Roll con glaseado y fresa.','roll-fresa'],
 ['35','Roll clásico de canela','post',6.5,'Espiral de canela horneada.','roll-clasico'],
 ['36','Muffin de arándanos','post',6.5,'Muffin suave con arándanos.','muffin'],
 ['37','Palmera de hojaldre','post',4.5,'Hojaldre crujiente caramelizado.','palmera'],
 ['38','Galleta con chispas','post',5,'Galleta con trozos de chocolate.','galleta'],
 ['39','Danish de frambuesa','post',8.5,'Hojaldre con frambuesas.','danish-frambuesa'],
 ['40','Danish de crema','post',7.5,'Hojaldre con crema pastelera.','danish-crema'],
 ['41','Milhojas','post',9,'Capas de hojaldre y crema.','milhojas'],
 ['42','Tartaleta de chocolate','post',9.5,'Tartaleta con cobertura de chocolate.','tarta-chocolate'],
 ['43','Pain au chocolat','post',7.5,'Hojaldre relleno de chocolate.','pain-chocolat'],
 ['44','Danish de pera','post',8.5,'Hojaldre con pera caramelizada.','danish-pera'],
 ['45','Brioche dulce','pan',5,'Pan esponjoso ligeramente dulce.','brioche'],
 ['46','Frappé de chocolate','beb',13,'Bebida fría con chocolate.','frappe-chocolate'],
 ['47','Frappé de leche condensada','beb',12,'Bebida fría cremosa.','frappe-leche'],
 ['48','Frappé de caramelo','beb',13,'Bebida fría con salsa de caramelo.','frappe-caramelo'],
 ['49','Frappé de avellana','beb',14,'Bebida fría con avellana.','frappe-avellana'],
 ['50','Frappé de fresa','beb',13,'Bebida fría de fresa con crema.','frappe-fresa'],
 ['51','Frappé de capuchino','beb',14,'Café frío con crema.','frappe-capuchino'],
 ['52','Frappé de galleta','beb',14,'Bebida fría con galleta de chocolate.','frappe-oreo'],
 ['53','Frappé de matcha','beb',15,'Bebida fría de té matcha.','frappe-matcha']
 ];
 // Prices and inventory are portfolio examples and fully editable.
 list.forEach(([n,name,category_id,price,description,photo],position)=>{const id=`p${n}`;products.push({id,category_id,name,slug:name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-'),description,image_url:`/images/${photo}.webp`,image_alt:name,allergens:'',active:true,position,version:1});variants.push({id:`v${n}`,product_id:id,sku:`ANA-${String(n).padStart(3,'0')}`,label:'Unidad',price_cents:Math.round(price*100),points_cost:Math.round(price*10),stock:40,active:true,version:1});});
 const settings={id:1,name:'Panadería Ana',tagline:'El gusto de compartir.',logo_url:'/brand/logo.png',address:'',contact_email:'',phone:'',whatsapp:'',points_per_sol:1,min_redeem_points:1,store_open:true,delivery_enabled:true,pickup_enabled:true,open_time:'08:00',close_time:'20:00',open_days:[0,1,2,3,4,5,6],lead_minutes:30,slot_minutes:30,max_orders_per_slot:20,closed_dates:[],version:1};
 const banners=[
 ['b0','carta','El gusto de volver a casa.','Panes, postres y bebidas para disfrutar juntos.','Explorar la carta','/carta','banner-panes',false],
 ['b1','coleccion','Un poquito de Ana, contigo.','Descubre la colección de la casa.','Ver colección','/coleccion','banner-coleccion',false],
 ['b2','carta','Galletas de miel','Suaves, doradas y dulces.','Ver carta','/carta','banner-publicidad-1',true],
 ['b3','carta','Croissant de mantequilla','Bollería para acompañar el día.','Ver carta','/carta','banner-publicidad-2',true],
 ['b4','carta','Pan rústico','Descubre nuestra selección de panes.','Ver carta','/carta','banner-publicidad-3',true],
 ['b5','carta','Bollería de vainilla','Un momento dulce.','Ver carta','/carta','banner-publicidad-4',true],
 ['b6','historia','Nuestra historia','Un nombre que nos inspira.','Ver carta','/carta','banner-panes',false]
 ].map(([id,section,title,subtitle,cta_label,href,photo,image_only],position)=>({id,section,title,subtitle,cta_label,href,image_url:`/images/${photo}.webp`,image_only,position,active:true,version:1}));
 const pages=[{id:'historia',title:'Nuestra historia',intro:'Ana, un nombre elegido en honor a mamá.',blocks:[{title:'Nuestros comienzos',text:'Panadería Ana nace como un proyecto de diseño y desarrollo de una tienda artesanal.',image_url:'/images/historia-pan.webp'},{title:'Nuestra esencia',text:'Una experiencia sencilla para descubrir, pedir y compartir.',image_url:'/images/historia-mesa.webp'},{title:'Tradición',text:'Inspirada en el pan de cada día.'},{title:'Cercanía',text:'Pensada para la comunidad.'},{title:'Cuidado',text:'Atención a cada detalle.'},{title:'Nuestra carta',text:'Panes, postres y bebidas en un solo lugar.',image_url:'/images/masa-madre.webp'},{title:'Colección de la casa',text:'Objetos para llevar Ana contigo.',image_url:'/images/historia-coleccion.webp'}],active:true,version:1},...['privacidad','terminos','reclamos'].map((id,i)=>({id,title:['Privacidad','Términos','Reclamaciones'][i],intro:'Proyecto de portafolio. No ingreses información personal real ni datos de tarjetas.',blocks:[],active:true,version:1}))];
 const zones=['San Isidro','Lince','Miraflores','Surquillo'].map((district,i)=>({id:'z'+i,department:'Lima',province:'Lima',district,name:district,fee_cents:500,active:true,coverage:'district',lat:null,lng:null,radius_km:null,version:1}));
 const faqs=[['¿Cómo realizo un pedido?','Añade productos, selecciona entrega y confirma el pago de prueba.'],['¿Cómo gano puntos?','Cada sol entero en productos suma un punto, según la configuración.'],['¿Puedo recoger mi pedido?','Sí, selecciona recojo en tienda en el carrito.']].map(([question,answer],position)=>({id:'f'+position,question,answer,position,active:true,version:1}));
 return {settings:[settings],categories,products,variants,banners,pages,zones,faqs,users:[],addresses:[],sessions:[],orders:[],ledger:[],media:[],messages:[],audit:[]};
}
