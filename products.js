// Дерево каталога: [slug, название, [подкатегории]] — slug как на bassmagaz.ru
const T=[
['1_avto_akustika_klassicheskaya','Авто акустика классическая',[['2kh_komponentnaya','2х-компонентная'],['3kh_komponentnaya','3х-компонентная'],['koaksialnaya','Коаксиальная'],['tvitery','Твитеры'],['morskaya','Морская']]],
['2_avto_akustika_estradnaya','Авто акустика эстрадная',[['srednechastotnaya','Среднечастотная'],['shirokopolosnaya','Широкополосная'],['midbasy','Мидбасы'],['tvitery_estradnye','Твитеры эстрадные'],['zapchasti_dlya_akustiki','Запчасти для акустики']]],
['3_sabvufery','Сабвуферы',[['passivnye_sabvufery_1','Пассивные сабвуферы'],['aktivnye_sabvufery','Активные сабвуферы'],['zapchasti_dlya_sabvuferov','Запчасти для сабвуферов']]],
['4_magnitoly_i_aksessuary','Магнитолы и аксессуары',[['magnitoly','Магнитолы'],['ramki','Рамки'],['komplekt_provodov','Комплект проводов'],['iso','ISO'],['kamery_zadnego_vida','Камеры заднего вида'],['videoregistratory','Видеорегистраторы'],['protsessory','Процессоры'],['antenny','Антенны'],['adaptery_i_perekhodniki','Адаптеры и переходники'],['aksessuary','Аксессуары']]],
['5_usiliteli_i_aksessuary','Усилители и аксессуары',[['protsessory_1','Процессоры'],['aksessuary_2','Аксессуары'],['1_kanalnye_monobloki','1 канальные моноблоки'],['2_kanalnye','2 канальные'],['4_kanalnye_i_drugie_3_6_8','4 канальные и другие (3;6;8)']]],
['6_vibro_i_shumoizolyatsiya','Вибро и шумоизоляция',[['vibroizolyatsiya','Виброизоляция'],['shumoizolyatsiya','Шумоизоляция'],['dlya_kanalizatsii','Для канализации'],['karpet','Карпет'],['lenty','Ленты'],['aksessuary_1','Аксессуары']]],
['7_pitanie','Питание',[['generatory_i_komplektuyushchie','Генераторы',[['generatory','Генераторы'],['komplektuyushchieO4O','Комплектующие']]],['akkumulyatory_i_aksessuary','Аккумуляторы'],['komplektuyushchie','Комплектующие',[['nakonechniki','Наконечники'],['predokhraniteli','Предохранители'],['distribyutory','Дистрибьюторы'],['termousadochnaya_trubka','Термоусадочная трубка'],['neylonovyy_rukav_zmeyka','Нейлоновый рукав змейка']]],['kabel','Кабель',[['akusticheskiy_kabel','Акустический кабель'],['silovoy_kabel','Силовой кабель'],['komplekty_kabeley','Комплекты кабелей'],['mezhblochnyy_i_y_kabel','Межблочный и Y кабель'],['montazhnyy_kabel','Монтажный кабель']]],['izmeriteli_i_adaptery','Измерители и адаптеры'],['zaryadnoe_ustroystvo','Зарядное устройство'],['batareyki','Батарейки']]],
['8_koroba_podiumy_koltsa_i_setki','Короба, подиумы, кольца и сетки',[['koroba_terminaly_i_aksessuary','Короба, терминалы и аксессуары',[['koroba','Короба'],['terminaly_dlya_sabvuferov','Терминалы для сабвуферов'],['fazoinvertornye_truby_terminaly','Фазоинверторные трубы (терминалы)']]],['podiumy_nakladki_i_polki','Подиумы, накладки и полки',[['podiumy','Подиумы'],['polki','Полки'],['nakladki','Накладки']]],['koltsa_prostavochnye','Кольца проставочные'],['setki_grili','Сетки (грили)']]],
['9_parktroniki_i_signalizatsii','Парктроники и сигнализации',[['parktroniki','Парктроники'],['signalizatsii_i_komplektuyushchie','Сигнализации и комплектующие']]],
['raskhodniki_i_krepyezh','Расходники и крепёж'],
['firmennaya_atributika','Фирменная атрибутика',[['atributika_teyes','Атрибутика Teyes'],['atributika_bassmagaz','Атрибутика Bassmagaz'],['atributika_pride','Атрибутика Pride'],['atributika_ural_ural','Атрибутика Ural (Урал)']]],
['likvidatsiya_i_b_u','Ликвидация и Б.У.']
];
const CATS=(function n(a){return a.map(x=>({s:x[0],n:x[1],c:x[2]?n(x[2]):null}))})(T);

// Формат товара под выгрузку из Битрикса/API. Первые три товара — реальные (с bassmagaz.ru).
const PRODUCTS=[
{id:1,slug:'avto_magnitola_swat_anb_7020',name:'Авто магнитола Swat ANB-7020',brand:'Swat',category:'4_magnitoly_i_aksessuary/magnitoly',price:10990,oldPrice:0,badge:'Советуем',inStock:true,image:'img/head-unit.svg',sku:'ANB-7020',description:'Автомагнитола Swat ANB-7020. Подробности и комплектацию уточняйте у менеджера.',specs:{'Бренд':'Swat','Артикул':'ANB-7020'}},
{id:2,slug:'colt_scout_6_component',name:'Colt Scout 6 component',brand:'Colt',category:'1_avto_akustika_klassicheskaya/2kh_komponentnaya',price:3950,oldPrice:0,badge:'Советуем',inStock:true,image:'img/speaker.svg',sku:'Scout 6',description:'Компонентная акустика Colt Scout 6. Подробности уточняйте у менеджера.',specs:{'Бренд':'Colt','Артикул':'Scout 6'}},
{id:3,slug:'generator_wps_krauf_tesla_253a',name:'Генератор WPS Krauf Tesla 253A',brand:'Krauf',category:'7_pitanie/generatory_i_komplektuyushchie/generatory',price:14500,oldPrice:0,badge:'Советуем',inStock:true,image:'img/alternator.svg',sku:'Tesla 253A',description:'Генератор WPS Krauf Tesla 253A. Подробности уточняйте у менеджера.',specs:{'Бренд':'Krauf','Артикул':'Tesla 253A'}}
];

// ДЕМО-ДАННЫЕ: заменить реальными. Ниже генерируются 3 вымышленных товара на каждую конечную подкатегорию.
const BR=['Teyes','Alphard','Idol Audio','CARAV','Basson','AMP','Incar','Comfort Mat','Swat','Colt','Krauf'];
const BASE=[2000,3500,2500,6000,4500,7000,1800,2200,2800,3200];
const IMG={1:'speaker',2:'speaker',3:'speaker',4:'head-unit',5:'head-unit',7:'alternator'};
(function g(l,path){l.forEach(x=>{const p=path.concat(x.s);if(x.c)return g(x.c,p);for(let k=0;k<3;k++){const id=PRODUCTS.length+1,top=parseInt(p[0])||0,br=BR[(id*3+k)%BR.length],code=String.fromCharCode(65+id%26)+(100+id*7%900),price=Math.round(BASE[top]*(1+(id*37%9)/4)/10)*10,bd=[null,'Хит','Новинка','Акция'][id%4];
PRODUCTS.push({id,slug:'demo_'+id,name:x.n+' '+br+' '+code,brand:br,category:p.join('/'),price,oldPrice:bd==='Акция'?Math.round(price*1.15/10)*10:0,badge:bd,inStock:id%7!==0,image:'img/'+(IMG[top]||'generic')+'.svg',sku:code,description:'Демо-описание товара. Точную комплектацию и характеристики уточняйте у менеджера.',specs:{'Бренд':br,'Артикул':code,'Гарантия':'12 мес.'}})}})})(CATS,[]);
