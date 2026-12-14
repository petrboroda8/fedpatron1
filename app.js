(function(){
var $=function(s){return document.querySelector(s)},A=$('#app'),HOME=$('#home'),CN=$('#cn'),D=$('#drawer'),QV=$('#qv');
var E=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var R=function(n){return n.toLocaleString('ru-RU')+' ₽'};
var store={get:function(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
var cart=store.get('bm-cart',[]);
var byId=function(id){return PRODUCTS.find(function(p){return p.id==id})};
var find=function(v){return PRODUCTS.filter(function(p){return(p.name+' '+p.brand).toLowerCase().indexOf(v)>-1})};
function node(parts){var l=CATS,n=null;for(var i=0;i<parts.length;i++){n=l.find(function(x){return x.s===parts[i]});if(!n)return null;l=n.c||[]}return n}
function names(parts){var l=CATS;return parts.map(function(s){var n=l.find(function(x){return x.s===s});l=n&&n.c||[];return n})}
function pl(n){var a=n%10,b=n%100;return a==1&&b!=11?'товар':(a>1&&a<5&&(b<12||b>14))?'товара':'товаров'}
function cr(a){return '<nav class="cr" aria-label="Хлебные крошки">'+a.map(function(x){return x[0]?'<a href="'+x[0]+'">'+E(x[1])+'</a>':'<span>'+E(x[1])+'</span>'}).join(' / ')+'</nav>'}
function chain(parts){var ns=names(parts);return [['#/','Главная'],['#/catalog','Каталог']].concat(ns.map(function(x,i){return [i<ns.length-1?'#/catalog/'+parts.slice(0,i+1).join('/'):0,x.n]}))}
function card(p){return '<article class="card"><a class="ph" href="#/product/'+p.slug+'"><img src="'+p.image+'" alt="'+E(p.name)+'" loading="lazy" width="400" height="300"></a>'+(p.badge?'<span class="tag">'+p.badge+'</span>':'')+'<h3><a href="#/product/'+p.slug+'">'+E(p.name)+'</a></h3><div><span class="pr">'+R(p.price)+'</span>'+(p.oldPrice?'<s class="old">'+R(p.oldPrice)+'</s>':'')+'<small class="st">'+(p.inStock?'В наличии':'Под заказ')+'</small></div><div class="row"><button class="btn p" data-add="'+p.id+'">В корзину</button><a class="btn" href="#/product/'+p.slug+'">Подробнее</a><button class="btn ic" data-qv="'+p.id+'" aria-label="Быстрый просмотр">👁</button></div></article>'}
function vNone(){return ['<h1>Страница не найдена</h1><a class="btn p" href="#/catalog">В каталог</a>']}

/* корзина */
function count(){return cart.reduce(function(s,c){return s+c.q},0)}
function save(){store.set('bm-cart',cart);CN.textContent=count();var b=CN.parentNode;b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function add(id,q){var c=cart.find(function(x){return x.id==id});c?c.q+=q:cart.push({id:+id,q:q});save()}
function chg(id,d){var c=cart.find(function(x){return x.id==id});if(!c)return;c.q+=d;if(c.q<1)cart=cart.filter(function(x){return x!==c});save()}
function lines(){return cart.map(function(c){return{p:byId(c.id),q:c.q}}).filter(function(x){return x.p})}
function total(){return lines().reduce(function(s,x){return s+x.p.price*x.q},0)}
function rows(){return lines().map(function(x){return '<div class="ln"><img src="'+x.p.image+'" alt="" width="64" height="48"><div><a href="#/product/'+x.p.slug+'" data-close>'+E(x.p.name)+'</a><b>'+R(x.p.price*x.q)+'</b></div><div class="qt"><button data-dec="'+x.p.id+'" aria-label="Меньше">−</button><span>'+x.q+'</span><button data-inc="'+x.p.id+'" aria-label="Больше">+</button></div><button class="x" data-del="'+x.p.id+'" aria-label="Удалить">✕</button></div>'}).join('')}
function drawer(){D.innerHTML='<div class="tb"><h2 style="font-size:22px;margin:0">Корзина</h2><button class="btn ic" data-close aria-label="Закрыть">✕</button></div>'+(cart.length?rows()+'<p class="pr" style="margin:16px 0">Итого: '+R(total())+'</p><a class="btn p" href="#/basket" data-close>Оформить заказ</a>':'<p class="em">Корзина пуста</p><a class="btn p" href="#/catalog" data-close>В каталог</a>')}
function openD(){drawer();if(!D.open)D.showModal()}
function refresh(){if(D.open)drawer();var r=$('#rows');if(r){if(!cart.length)route();else{r.innerHTML=rows();$('#tot').textContent='Итого: '+R(total())}}}
function qv(id){var p=byId(id);QV.innerHTML='<div class="tb"><h2 style="font-size:20px;margin:0">'+E(p.name)+'</h2><button class="btn ic" data-close aria-label="Закрыть">✕</button></div><div class="ph"><img src="'+p.image+'" alt="'+E(p.name)+'" width="400" height="300"></div><p class="pr" style="margin:12px 0">'+R(p.price)+'</p><p>'+E(p.description)+'</p><div class="row" style="margin-top:16px"><button class="btn p" data-add="'+p.id+'">В корзину</button><a class="btn" href="#/product/'+p.slug+'" data-close>Подробнее</a></div>';QV.showModal()}

/* представления: возвращают [html, после_вставки] */
function vRoot(){return [cr([['#/','Главная'],[0,'Каталог']])+'<h1>Каталог</h1><div class="bento">'+CATS.map(function(c){return '<a class="cat" href="#/catalog/'+c.s+'"><h3>'+E(c.n)+'</h3><small>'+(c.c?c.c.length+' разделов':'Все товары')+'</small></a>'}).join('')+'</div>']}
function vCat(parts,q){
var n=node(parts);if(!n)return vNone();var path=parts.join('/');
var scope=PRODUCTS.filter(function(p){return p.category===path||p.category.indexOf(path+'/')===0});
var brands=[];scope.forEach(function(p){if(brands.indexOf(p.brand)<0)brands.push(p.brand)});brands.sort();
var sel=(q.b||'').split(',');
var html=cr(chain(parts))+'<h1>'+E(n.n)+'</h1>'+(n.c?'<div class="chips">'+n.c.map(function(c){return '<a class="chip" href="#/catalog/'+path+'/'+c.s+'">'+E(c.n)+'</a>'}).join('')+'</div>':'')
+'<div class="lay"><form class="fl" id="ff"><h3>Фильтры</h3><fieldset><legend>Бренд</legend>'+brands.map(function(b){return '<label><input type="checkbox" name="b" value="'+E(b)+'"'+(sel.indexOf(b)>-1?' checked':'')+'> '+E(b)+'</label>'}).join('')+'</fieldset><label>Цена от <input name="min" type="number" min="0" value="'+E(q.min||'')+'"></label><label>до <input name="max" type="number" min="0" value="'+E(q.max||'')+'"></label><label><input type="checkbox" name="st"'+(q.st?' checked':'')+'> Только в наличии</label></form><div><div class="tb"><span id="cnt"></span><select id="so" aria-label="Сортировка"><option value="">По популярности</option><option value="pa">Цена по возрастанию</option><option value="pd">Цена по убыванию</option><option value="nw">Сначала новинки</option></select></div><div class="grid3 g4" id="gr"></div></div></div>';
return [html,function(){$('#so').value=q.so||'';var f=$('#ff'),so=$('#so');
function draw(){var fd=new FormData(f),bs=fd.getAll('b'),min=+fd.get('min')||0,max=+fd.get('max')||1e9,st=fd.get('st'),s=so.value;
var l=scope.filter(function(p){return(!bs.length||bs.indexOf(p.brand)>-1)&&p.price>=min&&p.price<=max&&(!st||p.inStock)});
if(s==='pa')l.sort(function(a,b){return a.price-b.price});if(s==='pd')l.sort(function(a,b){return b.price-a.price});if(s==='nw')l.sort(function(a,b){return(b.badge==='Новинка')-(a.badge==='Новинка')});
$('#cnt').textContent='Найдено '+l.length+' '+pl(l.length);
$('#gr').innerHTML=l.length?l.map(card).join(''):'<p class="em">'+(scope.length?'Ничего не найдено. Измените фильтры.':'В этой категории пока нет товаров')+'</p>';
var u=new URLSearchParams();if(bs.length)u.set('b',bs.join(','));if(fd.get('min'))u.set('min',fd.get('min'));if(fd.get('max'))u.set('max',fd.get('max'));if(st)u.set('st','1');if(s)u.set('so',s);
history.replaceState(null,'',location.hash.split('?')[0]+(u.toString()?'?'+u:''))}
f.addEventListener('input',draw);so.addEventListener('change',draw);draw()}]}
function vProd(slug){
var p=PRODUCTS.find(function(x){return x.slug===slug});if(!p)return vNone();var parts=p.category.split('/');
var rel=PRODUCTS.filter(function(x){return x.category===p.category&&x!==p}).slice(0,3);
return [cr(chain(parts).map(function(x,i,a){return i===a.length-1?['#/catalog/'+p.category,x[1]]:x}).concat([[0,p.name]]))
+'<div class="pg"><div class="ph"><img src="'+p.image+'" alt="'+E(p.name)+'" width="400" height="300"></div><div><h1>'+E(p.name)+'</h1><p class="st">'+(p.inStock?'В наличии':'Под заказ')+' · Артикул '+E(p.sku)+' · '+E(p.brand)+'</p><div style="margin:10px 0"><span class="pr">'+R(p.price)+'</span>'+(p.oldPrice?'<s class="old">'+R(p.oldPrice)+'</s>':'')+'</div><div class="row" style="margin:18px 0"><span class="qt"><button data-q="-1" aria-label="Меньше">−</button><b id="qty">1</b><button data-q="1" aria-label="Больше">+</button></span><button class="btn p" data-addq="'+p.id+'">В корзину</button><button class="btn" data-oc>Купить в 1 клик</button></div><form class="oc of" hidden><input type="tel" name="ph" placeholder="+7 (___) ___-__-__" aria-label="Телефон" required><button class="btn p">Перезвоните мне</button></form><a class="btn" href="https://t.me/Bassmagaz?text='+encodeURIComponent('Хочу установить: '+p.name)+'">Установить в нашем сервисе</a></div></div>'
+'<div class="tabs"><button class="on" data-tab="d">Описание</button><button data-tab="s">Характеристики</button><button data-tab="p">Доставка и оплата</button></div>'
+'<div class="tp on" data-p="d"><p>'+E(p.description)+'</p></div><div class="tp" data-p="s"><table class="spec">'+Object.keys(p.specs).map(function(k){return '<tr><td>'+E(k)+'</td><td>'+E(p.specs[k])+'</td></tr>'}).join('')+'</table></div><div class="tp" data-p="p"><p>Самовывоз: Владимир, ул. Погодина, 5г (2 этаж), ежедневно 09:00–19:00. Доставка по всей России. Подробные условия уточняйте по телефону +7 (930) 830-07-14.</p></div>'
+(rel.length?'<h2 style="margin-top:40px">С этим покупают</h2><div class="grid3">'+rel.map(card).join('')+'</div>':'')]}
function vSearch(v){var l=v?find(v.toLowerCase()):[];return [cr([['#/','Главная'],[0,'Поиск']])+'<h1>Поиск: '+E(v||'')+'</h1>'+(l.length?'<div class="grid3 g4">'+l.map(card).join('')+'</div>':'<p class="em">Ничего не найдено</p>')]}
function vBasket(){var c=cr([['#/','Главная'],[0,'Корзина']])+'<h1>Корзина</h1>';if(!cart.length)return [c+'<p class="em">Корзина пуста</p><a class="btn p" href="#/catalog">Перейти в каталог</a>'];
return [c+'<div id="rows">'+rows()+'</div><p class="pr" id="tot">Итого: '+R(total())+'</p><form class="of" id="of"><input type="text" name="nm" placeholder="Ваше имя" aria-label="Имя" required><input type="tel" name="ph" placeholder="+7 (___) ___-__-__" aria-label="Телефон" required><label><input type="radio" name="dl" value="pickup" checked> Самовывоз: ул. Погодина, 5г</label><label><input type="radio" name="dl" value="delivery"> Доставка</label><label><input type="checkbox" name="ok" required> Согласен на обработку персональных данных</label><button class="btn p" type="submit">Оформить заказ</button><small id="om"></small></form>']}

/* роутер */
function route(){
var h=location.hash||'#/';
if(h.slice(0,2)!=='#/'){HOME.hidden=false;A.hidden=true;var t=h.length>1&&document.getElementById(h.slice(1));if(t)t.scrollIntoView();return}
var sp=h.slice(2).split('?'),q=Object.fromEntries(new URLSearchParams(sp[1]||'')),parts=sp[0].split('/').filter(Boolean),v;
if(!parts.length){HOME.hidden=false;A.hidden=true;scrollTo(0,0);return}
if(parts[0]==='catalog')v=parts.length>1?vCat(parts.slice(1),q):vRoot();
else if(parts[0]==='product')v=vProd(parts[1]);
else if(parts[0]==='basket')v=vBasket();
else if(parts[0]==='search')v=vSearch(q.q);
else v=vNone();
HOME.hidden=true;A.hidden=false;A.innerHTML=v[0];A.classList.remove('fade');void A.offsetWidth;A.classList.add('fade');scrollTo(0,0);if(v[1])v[1]();
document.title=(A.querySelector('h1')?A.querySelector('h1').textContent+' — ':'')+'BassMagaz'}
window.addEventListener('hashchange',route);

/* события */
document.addEventListener('click',function(e){
if(e.target.tagName==='DIALOG'){e.target.close();return}
var t=e.target.closest('[data-add],[data-qv],[data-inc],[data-dec],[data-del],[data-tab],[data-addq],[data-oc],[data-q],[data-close]');if(!t)return;var d=t.dataset;
if('add' in d){var dl=t.closest('dialog');if(dl)dl.close();add(d.add,1);openD()}
else if('qv' in d)qv(d.qv);
else if('inc' in d){chg(d.inc,1);refresh()}
else if('dec' in d){chg(d.dec,-1);refresh()}
else if('del' in d){chg(d.del,-99);refresh()}
else if('tab' in d){document.querySelectorAll('.tabs button').forEach(function(b){b.classList.toggle('on',b===t)});document.querySelectorAll('.tp').forEach(function(x){x.classList.toggle('on',x.dataset.p===d.tab)})}
else if('addq' in d){add(d.addq,+$('#qty').textContent);openD()}
else if('oc' in d){$('.oc').hidden=false}
else if('q' in d){var el=$('#qty');el.textContent=Math.max(1,+el.textContent+ +d.q)}
else if('close' in d){var dg=t.closest('dialog');if(dg)dg.close()}});
document.addEventListener('submit',function(e){var f=e.target;
if(f.id==='of'){e.preventDefault();if(f.ph.value.length<18){$('#om').textContent='Введите телефон полностью';return}cart=[];save();A.innerHTML='<h1>Заказ принят</h1><p>Спасибо! Мы перезвоним в рабочее время (09:00–19:00).</p><a class="btn p" href="#/catalog">Продолжить покупки</a>'}
else if(f.classList.contains('oc')){e.preventDefault();f.innerHTML='<p>Заявка принята, перезвоним в рабочее время.</p>'}});
document.addEventListener('input',function(e){var el=e.target;if(el.name!=='ph')return;var d=el.value.replace(/\D/g,'');if(d[0]==='8'||d[0]==='7')d=d.slice(1);d=d.slice(0,10);var s='+7';if(d.length)s+=' ('+d.slice(0,3);if(d.length>=3)s+=') '+d.slice(3,6);if(d.length>=6)s+='-'+d.slice(6,8);if(d.length>=8)s+='-'+d.slice(8,10);el.value=s});
$('#cart').onclick=openD;
var q=$('#q'),sg=$('#sg');
q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),l=v.length<2?[]:find(v).slice(0,5);sg.hidden=!l.length;sg.innerHTML=l.map(function(p){return '<a href="#/product/'+p.slug+'"><img src="'+p.image+'" alt="" width="40" height="30">'+E(p.name)+'</a>'}).join('')});
q.addEventListener('keydown',function(e){if(e.key==='Enter'&&q.value.trim()){sg.hidden=true;location.hash='#/search?q='+encodeURIComponent(q.value.trim())}});
document.addEventListener('click',function(e){if(!e.target.closest('.sw'))sg.hidden=true});
CN.textContent=count();route();
})();
