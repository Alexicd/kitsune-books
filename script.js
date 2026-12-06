// Kitsune Books - SPA con JavaScript puro
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const money = n => 'S/ ' + n.toFixed(2);

// ---------- Base de productos: id, título, kanji, precio, categoría, géneros, demografía, editorial, stock, color ----------
const P = [
 [1,'Jujutsu Kaisen','呪',49.9,'Manga',['Acción','Aventura','Fantasia'],'Shonen','Ivrea','En stock','#1f6f78'],
 [2,'Chainsaw Man','チェ',49.9,'Manga',['Acción','Terror','Fantasia'],'Shonen','Ivrea','En stock','#c0392b'],
 [3,'SPY x FAMILY','SPY',49.9,'Manga',['Acción','Comedia','Slice of life'],'Shonen','Ivrea','En stock','#d86f8f'],
 [4,'My Hero Academia','僕',49.9,'Manga',['Acción','Aventura'],'Shonen','Planeta Cómic','En stock','#1c8c4a'],
 [5,'Dr. Stone','石',48.9,'Manga',['Aventura','Ciencia ficción','Comedia'],'Shonen','Ivrea','En stock','#5aa83c'],
 [6,'Jibaku Shōnen Hanako-kun','花子',49.9,'Manga',['Misterio','Fantasia','Romance'],'Shojo','Ivrea','En stock','#b8434f'],
 [7,'Haikyū!!','排球',40.5,'Manga',['Deportes','Comedia','Drama'],'Shonen','Planeta Cómic','En stock','#e88a1a'],
 [8,'Tokyo Ghoul','喰',49.9,'Manga',['Terror','Acción','Drama','Misterio'],'Seinen','Ivrea','En stock','#333'],
 [9,'Death Note','死',49.9,'Manga',['Misterio','Drama','Terror'],'Shonen','Norma Editorial','En stock','#222'],
 [10,'Kusuriya no Hitorigoto','薬',49.9,'Manga',['Misterio','Drama','Romance'],'Seinen','Ivrea','Preventa','#2f7d6b'],
 [11,'Banana Fish','BF',49.9,'Manga',['Acción','Drama','Misterio'],'Shojo','Panini Manga','En stock','#e3b505'],
 [12,'One Piece','海賊',49.9,'Manga',['Aventura','Acción','Fantasia'],'Shonen','Planeta Cómic','En stock','#d94f2b'],
 [13,'Naruto','忍',49.9,'Manga',['Acción','Aventura'],'Shonen','Planeta Cómic','Últimas unidades','#f08a24'],
 [14,'Demon Slayer','鬼滅',35.9,'Manga',['Acción','Fantasia','Aventura'],'Shonen','Norma Editorial','Últimas unidades','#2e7d5b'],
 [15,'Attack on Titan','進撃',31,'Manga',['Acción','Drama','Terror'],'Shonen','Norma Editorial','En stock','#8a2b2b'],
 [16,'Tokyo Revengers','東卍',35.9,'Manga',['Acción','Drama','Ciencia ficción'],'Shonen','Norma Editorial','Últimas unidades','#b3202a'],
 [17,'Dragon Ball','龍',49.9,'Manga',['Acción','Aventura','Comedia'],'Shonen','Planeta Cómic','En stock','#f2a900'],
 [18,'Solo Leveling','俺',49.9,'Manhwa',['Acción','Fantasia','Aventura'],'Seinen','Ivrea','En stock','#2a4d9b'],
 [19,'Tower of God','塔',49.9,'Manhwa',['Aventura','Fantasia','Misterio'],'Shonen','Ivrea','En stock','#3d6fb6'],
 [21,'Heaven Official\'s Blessing','天官',49.9,'Manhua',['Fantasia','Romance','Aventura'],'Shojo','Panini Manga','Preventa','#c2495c']
].map(a => ({id:a[0],t:a[1],k:a[2],p:a[3],c:a[4],g:a[5],d:a[6],e:a[7],s:a[8],col:a[9]}));
const byId = id => P.find(p => p.id === id);

// Portadas reales (AniList / Jikan). Si aún no cargan, se muestra un libro ilustrado sin texto.
const NOCOVER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EF5F18"/><stop offset="1" stop-color="#794199"/></linearGradient></defs><rect width="200" height="300" fill="url(#g)"/><path d="M45 85h50q5 0 5 5v120q0-8-8-8H45zM155 85h-50q-5 0-5 5v120q0-8 8-8h47z" fill="#fff" opacity=".9"/></svg>');
const slug = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Primero se usa la imagen local imagenes/portadas/<titulo>.jpg; si falta, AniList; si no, el libro ilustrado.
const cover = p => `imagenes/portadas/${slug(p.t)}.jpg`;
const imgFail = (el, id) => { if (!el.dataset.t && covers[id]) { el.dataset.t = 1; el.src = covers[id]; } else { el.onerror = null; el.src = NOCOVER; } };

const logoSVG = () => `<svg width="170" height="48" viewBox="0 0 170 48" role="img" aria-label="Kitsune Books"><circle cx="24" cy="24" r="21" fill="#EF5F18"/><path d="M9 8l9 7h12l9-7-3 16-12 17-12-17z" fill="#fff"/><path d="M9 8l5 4-3 5zM39 8l-5 4 3 5z" fill="#222"/><path d="M17 25q3 2 6 0M25 25q3 2 6 0" stroke="#222" stroke-width="2" fill="none"/><ellipse cx="3" cy="30" rx="4" ry="2.5" fill="#794199"/><text x="50" y="30" font-family="Arial Black,Arial" font-weight="900" font-size="22" fill="#EF5F18">KITSUNE</text><text x="52" y="44" font-family="Arial" font-size="10" letter-spacing="7" fill="#23192D">BOOKS</text><rect x="120" y="41" width="46" height="2.5" fill="#EF5F18"/></svg>`;
// Logo: usa imagenes/logo.png; si no existe, muestra el logo dibujado en SVG.
const logo = () => `<img src="imagenes/logo.png" alt="Kitsune Books" style="height:48px;width:auto;display:block" onerror="this.onerror=null;this.outerHTML=logoSVG()">`;
$$('[data-logo]').forEach(e => e.innerHTML = logo());

// ---------- Estado ----------
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
let cart = load('kb_cart', {}), favs = load('kb_favs', []), covers = load('kb_covers', {}), banner = load('kb_banner', '');
const F = {cat:'Manga', q:'', demo:'Todos', genres:new Set(), stock:new Set(), sort:'', favOnly:false};
const save = () => { try { localStorage.setItem('kb_cart', JSON.stringify(cart)); localStorage.setItem('kb_favs', JSON.stringify(favs)); } catch {} };
let discount = {type:null, v:0};

// ---------- Router ----------
let curProduct = null;
function navigateTo(view, param) {
  $$('main .view').forEach(v => v.classList.remove('active'));
  $('#' + view + '-view').classList.add('active');
  if (view === 'catalog') { if (param) F.cat = param; renderCatalog(); }
  if (view === 'product') { curProduct = param; renderProduct(param); }
  if (view === 'info') renderInfo(param);
  if (view === 'checkout') { if (!Object.keys(cart).length) { cart = {6:1,14:1,4:1}; save(); } renderSummary(); }
  $$('.links a').forEach(a => a.classList.toggle('act', a.dataset.go === view && (view === 'catalog' ? a.dataset.cat === F.cat : view === 'info' ? a.dataset.cat === param : true)));
  closeDrawer(); window.scrollTo({top:0, behavior:'smooth'});
}
document.addEventListener('click', e => {
  const go = e.target.closest('[data-go]');
  if (go) { F.favOnly = false; F.q = ''; $('#q').value = ''; $('#sugg').hidden = true;
    if (go.dataset.go === 'catalog') { F.demo = 'Todos'; F.genres.clear(); F.stock.clear(); if (go.dataset.stock) F.stock.add(go.dataset.stock); if (go.dataset.genre) F.genres.add(go.dataset.genre); if (go.dataset.demo) F.demo = go.dataset.demo; buildFilters();
      $$('[data-s]').forEach(i => i.checked = F.stock.has(i.dataset.s)); $$('[data-g]').forEach(i => i.checked = F.genres.has(i.dataset.g)); $$('[name=demo]').forEach(i => i.checked = i.value === F.demo); }
    navigateTo(go.dataset.go, go.dataset.cat || go.dataset.id && +go.dataset.id); return; }
  const add = e.target.closest('[data-add]'); if (add) { addCart(+add.dataset.add, 1); return; }
  const fav = e.target.closest('[data-fav]'); if (fav) { toggleFav(+fav.dataset.fav); }
});

// ---------- Tarjeta y listados ----------
const card = p => `<article class="card"><button class="heart ${favs.includes(p.id)?'on':''}" data-fav="${p.id}" aria-label="Favorito">${favs.includes(p.id)?'♥':'♡'}</button>
 <img src="${cover(p)}" onerror="imgFail(this,${p.id})" alt="${p.t} Tomo 1" data-go="product" data-id="${p.id}"><div class="info"><b>${p.t}</b>Tomo 1<div class="price">${money(p.p)}</div>
 ${p.s!=='En stock'?`<span class="tag o">${p.s}</span>`:''}</div><button class="add" data-add="${p.id}" aria-label="Agregar al carrito">🛒</button></article>`;

function renderHome() { $('#novedades').innerHTML = P.slice(0, 8).map(card).join(''); }
$('#prev').onclick = () => $('#novedades').scrollBy({left:-420});
$('#next').onclick = () => $('#novedades').scrollBy({left:420});
$('#newsForm').onsubmit = e => { e.preventDefault(); $('#newsMsg').textContent = '¡Gracias por unirte a la comunidad Kitsune!'; e.target.reset(); };

// ---------- Catálogo ----------
const genres = [...new Set(P.flatMap(p => p.g))].sort();
function buildFilters() {
  $('#demoF').innerHTML = ['Todos','Shonen','Shojo','Seinen'].map(d => `<label><input type="radio" name="demo" value="${d}" ${d==='Todos'?'checked':''}> ${d}</label>`).join('');
  $('#genreF').innerHTML = genres.map(g => `<label><input type="checkbox" data-g="${g}"> ${g}</label>`).join('');
  $('#stockF').innerHTML = ['En stock','Preventa'].map(s => `<label><input type="checkbox" data-s="${s}"> ${s}</label>`).join('');
  $$('[name=demo]').forEach(i => i.onchange = () => { F.demo = i.value; renderCatalog(); });
  $$('[data-g]').forEach(i => i.onchange = () => { i.checked ? F.genres.add(i.dataset.g) : F.genres.delete(i.dataset.g); renderCatalog(); });
  $$('[data-s]').forEach(i => i.onchange = () => { i.checked ? F.stock.add(i.dataset.s) : F.stock.delete(i.dataset.s); renderCatalog(); });
}
function renderCatalog() {
  let list = P.filter(p => (F.cat === 'Todos' || p.c === F.cat) && (F.demo === 'Todos' || p.d === F.demo)
    && [...F.genres].every(g => p.g.includes(g)) && (!F.stock.size || F.stock.has(p.s))
    && p.t.toLowerCase().includes(F.q.toLowerCase()) && (!F.favOnly || favs.includes(p.id)));
  if (F.sort === 'asc') list.sort((a, b) => a.p - b.p);
  if (F.sort === 'desc') list.sort((a, b) => b.p - a.p);
  if (F.sort === 'az') list.sort((a, b) => a.t.localeCompare(b.t));
  const title = F.favOnly ? 'Favoritos' : F.cat;
  $('#catTitle').textContent = title; $('#crumbCat').textContent = title;
  $('#count').textContent = list.length + ' productos encontrados';
  $('#grid').innerHTML = list.length ? list.map(card).join('') : '<p class="muted">No encontramos productos con esos filtros.</p>';
}
$('#sort').onchange = e => { F.sort = e.target.value; renderCatalog(); };
$('#clear').onclick = e => { e.preventDefault(); Object.assign(F, {demo:'Todos', q:'', favOnly:false}); F.genres.clear(); F.stock.clear(); $('#q').value = ''; buildFilters(); renderCatalog(); };
$('#q').oninput = e => {
  const v = e.target.value.trim().toLowerCase(), box = $('#sugg');
  const hits = v ? P.filter(p => p.t.toLowerCase().includes(v)).slice(0, 5) : [];
  box.hidden = !hits.length;
  box.innerHTML = hits.map(p => `<a data-go="product" data-id="${p.id}"><img src="${cover(p)}" onerror="imgFail(this,${p.id})" alt=""><span>${p.t}<br><small>${money(p.p)}</small></span></a>`).join('');
};
$('#q').onkeydown = e => { if (e.key === 'Enter') { F.q = e.target.value; F.favOnly = false; F.cat = 'Todos'; $('#sugg').hidden = true; navigateTo('catalog'); } };

// ---------- Ficha de producto ----------
let qty = 1;
function renderProduct(id) {
  const p = byId(id); qty = 1;
  $('#product-view').innerHTML = `<p class="crumb">Inicio &gt; Categorías &gt; ${p.c} &gt; ${p.t}</p>
  <div class="pd"><img src="${cover(p)}" onerror="imgFail(this,${p.id})" alt="${p.t} Tomo 1"><div><span class="tag ${p.s==='En stock'?'':'o'}">${p.s}</span>
  <h1>${p.t}</h1><p class="muted">Tomo 1</p><h2>${money(p.p)}</h2>
  <p style="margin:10px 0">Descubre el primer tomo de ${p.t}. ${p.g.join(', ')}: una historia pensada para empezar tu colección.</p>
  <div class="qty"><button id="qm">−</button><span id="qv">1</span><button id="qp">+</button></div><button class="btn" id="addP">🛒 Agregar al carrito</button>
  <table><tr><td>Género</td><td>${p.g.join(', ')}</td></tr><tr><td>Demografía</td><td>${p.d}</td></tr><tr><td>Editorial</td><td>${p.e}</td></tr><tr><td>Formato</td><td>Tapa blanda</td></tr><tr><td>Idioma</td><td>Español</td></tr><tr><td>ISBN</td><td>978-1234567890</td></tr></table>
  <button class="btn purple" data-fav="${p.id}">♡ Agregar a favoritos</button></div></div>
  <h2 class="sec">También te puede interesar</h2><div class="grid">${P.filter(x => x.id !== p.id && x.c === p.c).slice(0, 5).map(card).join('')}</div>`;
  $('#qm').onclick = () => $('#qv').textContent = qty = Math.max(1, qty - 1);
  $('#qp').onclick = () => $('#qv').textContent = ++qty;
  $('#addP').onclick = () => addCart(p.id, qty);
}

// ---------- Carrito y favoritos ----------
const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
const sub = () => Object.entries(cart).reduce((t, [id, q]) => t + byId(+id).p * q, 0);
function refresh() { $('#cartN').textContent = count(); $('#favN').textContent = favs.length; save(); renderDrawer(); renderFavs();
  if ($('#checkout-view').classList.contains('active')) renderSummary(); }
function addCart(id, n) { cart[id] = (cart[id] || 0) + n; refresh(); openDrawer(); }
function setQty(id, d) { cart[id] = (cart[id] || 0) + d; if (cart[id] <= 0) delete cart[id]; refresh(); }
function toggleFav(id) { favs = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id]; refresh(); renderHome();
  if ($('#catalog-view').classList.contains('active')) renderCatalog(); }
const openDrawer = () => { $('#drawer').classList.add('open'); $('#overlay').hidden = false; };
function closeDrawer() { $$('.drawer').forEach(d => d.classList.remove('open')); $('.filters').classList.remove('open'); $('#modal').hidden = true; $('#overlay').hidden = true; }
$$('[data-close]').forEach(b => b.onclick = closeDrawer);
$('#cartBtn').onclick = $('#bCart').onclick = openDrawer;
$('#closeDrawer').onclick = $('#overlay').onclick = closeDrawer;
$('#toCheckout').onclick = () => navigateTo('checkout');
const openFavs = () => { renderFavs(); $('#favDrawer').classList.add('open'); $('#overlay').hidden = false; };
$('#favBtn').onclick = $('#bFav').onclick = openFavs;
function renderFavs() {
  $('#favItems').innerHTML = favs.length ? favs.map(id => { const p = byId(id); return `<div class="sitem"><img src="${cover(p)}" onerror="imgFail(this,${p.id})" alt=""><div><b>${p.t}</b><br>Tomo 1 · ${money(p.p)}<br><button class="btn" data-mv="${id}">Mover al carrito</button> <button data-fav="${id}" aria-label="Quitar">✕</button></div></div>`; }).join('') : '<p class="muted">Aún no tienes favoritos.</p>';
}
$('#bSearch').onclick = () => { const b = $('.search'); b.style.display = 'block'; b.style.flex = '1 0 100%'; $('#q').focus(); window.scrollTo(0, 0); };
const itemRow = ([id, q], ctl) => { const p = byId(+id); return `<div class="sitem"><img src="${cover(p)}" onerror="imgFail(this,${p.id})" alt=""><div><b>${p.t}</b><br>Tomo 1 · Cantidad: ${q}<br>${money(p.p * q)}</div>${ctl ? `<button data-m="${id}">−</button><button data-p="${id}">+</button>` : ''}</div>`; };
function renderDrawer() {
  $('#drawerItems').innerHTML = count() ? Object.entries(cart).map(i => itemRow(i, true)).join('') : '<p class="muted">Tu carrito está vacío.</p>';
  $('#dTot').textContent = money(sub());
}
document.addEventListener('click', e => {
  const m = e.target.closest('[data-m]'), pl = e.target.closest('[data-p]'), mv = e.target.closest('[data-mv]');
  if (m) setQty(+m.dataset.m, -1); if (pl) setQty(+pl.dataset.p, 1);
  if (mv) { const id = +mv.dataset.mv; favs = favs.filter(f => f !== id); cart[id] = (cart[id] || 0) + 1; refresh(); renderHome(); }
});

// ---------- Checkout ----------
const LOC = {Piura:{Piura:['Piura','Castilla','Catacaos'],Sullana:['Sullana','Bellavista']}, Lima:{Lima:['Miraflores','San Isidro','Surco'],Callao:['Callao']},
 Arequipa:{Arequipa:['Yanahuara','Cercado']}, 'La Libertad':{Trujillo:['Trujillo','Huanchaco']}, Cusco:{Cusco:['Cusco','Wanchaq']}};
const opts = (arr) => '<option value="">Selecciona</option>' + arr.map(a => `<option>${a}</option>`).join('');
$('#f_dep').innerHTML = opts(Object.keys(LOC)); $('#f_pro').innerHTML = opts([]); $('#f_dis').innerHTML = opts([]);
$('#f_dep').onchange = e => { $('#f_pro').innerHTML = opts(Object.keys(LOC[e.target.value] || {})); $('#f_dis').innerHTML = opts([]); };
$('#f_pro').onchange = e => { $('#f_dis').innerHTML = opts((LOC[$('#f_dep').value] || {})[e.target.value] || []); };
const shipCost = () => discount.type === 'ship' ? 0 : +$('[name=ship]:checked').value;
function renderSummary() {
  $('#sumItems').innerHTML = Object.entries(cart).map(i => itemRow(i, true)).join('');
  const s = sub(), d = discount.type === 'pct' ? s * discount.v : discount.type === 'abs' ? Math.min(discount.v, s) : 0;
  $('#sSub').textContent = money(s); $('#sShip').textContent = shipCost() ? money(shipCost()) : 'Gratis';
  $('#sDiscRow').hidden = !d; $('#sDisc').textContent = '− ' + money(d); $('#sTot').textContent = money(s - d + shipCost());
}
$$('[name=ship]').forEach(r => r.onchange = renderSummary);
$('#applyCoupon').onclick = () => {
  const c = $('#coupon').value.trim().toUpperCase(), m = $('#couponMsg');
  if (c === 'KITSUNE10') discount = {type:'pct', v:.1}; else if (c === 'ENVIOGRATIS') discount = {type:'ship', v:0}; else if (c === 'MANGA20') discount = {type:'abs', v:20}; else discount = {type:null, v:0};
  m.className = discount.type ? 'ok' : 'err'; m.textContent = discount.type ? 'Cupón aplicado correctamente.' : 'Cupón no válido. Prueba KITSUNE10, MANGA20 o ENVIOGRATIS.'; renderSummary();
};
$('#pay').onclick = () => {
  const ids = ['f_nom','f_mail','f_tel','f_dir','f_dep','f_pro','f_dis']; let ok = true;
  ids.forEach(i => { const el = $('#' + i), good = el.value.trim() && (i !== 'f_mail' || /^\S+@\S+\.\S+$/.test(el.value)); el.classList.toggle('invalid', !good); if (!good) ok = false; });
  if (!$('#terms').checked) ok = false;
  $('#coMsg').textContent = ok ? '' : 'Completa los campos marcados y acepta los términos y condiciones.';
  if (!ok) return;
  const total = $('#sTot').textContent, n = 'KB-' + Math.floor(100000 + Math.random() * 900000);
  $$('.steps li').forEach(l => l.classList.add('on'));
  $('#checkout-view').innerHTML = `<div class="done"><div style="font-size:3rem">🦊</div><h2>¡Compra confirmada!</h2><p>Pedido <b>${n}</b> · Total ${total}</p><p class="muted">Enviaremos los detalles a ${$('#f_mail') ? '' : ''}tu correo.</p><button class="btn" data-go="home">Volver a Inicio</button></div>`;
  cart = {}; discount = {type:null, v:0}; refresh();
};


// ---------- Páginas informativas (Tienda, Nosotros y Ayuda) ----------
const cardsHTML = items => `<div class="igrid">${items.map(([t, d]) => `<div class="icard"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;
const faqHTML = items => items.map(([q, a]) => `<details class="qa"><summary>${q}</summary><p>${a}</p></details>`).join('');
const rowsHTML = (head, rows) => `<div class="tscroll"><table class="ptable"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const COLL = [
 ['Aventuras épicas', 'Viajes, rivales y mundos enormes para empezar a leer.', {genre:'Aventura'}],
 ['Terror y suspenso', 'Para leer con la luz encendida.', {genre:'Terror'}],
 ['Romance y drama', 'Historias que se sienten de verdad.', {genre:'Romance'}],
 ['Ciencia ficción', 'Futuros, ciencia y mucha imaginación.', {genre:'Ciencia ficción'}],
 ['Comedia y slice of life', 'Para reír y relajarte entre capítulos.', {genre:'Comedia'}],
 ['Deportes', 'Equipos, rivalidades y partidos que te hacen vibrar.', {genre:'Deportes'}],
 ['Shojo imperdibles', 'Emociones, misterio y personajes inolvidables.', {demo:'Shojo'}],
 ['Preventas del mes', 'Asegura tu tomo antes de que llegue a tienda.', {stock:'Preventa'}]
];
const collHTML = c => `<a class="icard coll" data-go="catalog" data-cat="Todos"${c[2].genre ? ` data-genre="${c[2].genre}"` : ''}${c[2].demo ? ` data-demo="${c[2].demo}"` : ''}${c[2].stock ? ` data-stock="${c[2].stock}"` : ''}><h3>${c[0]}</h3><p>${c[1]}</p><span class="more">Ver colección →</span></a>`;
const POSTS = [
 ['28 nov 2026', 'Guía', '5 mangas para empezar tu colección', 'Si recién empiezas, busca historias que cierren pronto o que tengan un primer tomo fuerte. Te recomendamos Jujutsu Kaisen, SPY x FAMILY, Dr. Stone, Haikyū!! y Death Note: cada uno tiene un género distinto, así que puedes probar y descubrir qué te gusta más.'],
 ['20 nov 2026', 'Aprende', 'Manga, manhwa y manhua: ¿en qué se diferencian?', 'El manga viene de Japón y se lee de derecha a izquierda. El manhwa es de Corea del Sur, se lee de izquierda a derecha y muchas historias nacieron como webtoons de lectura vertical. El manhua es de China y suele mezclar fantasía y artes marciales. Los tres están en Kitsune Books.'],
 ['12 nov 2026', 'Cuidado', 'Cómo cuidar tus tomos para que duren años', 'Guárdalos de pie y sin apretar, lejos del sol y de la humedad. Evita doblar el lomo al leer y límpialos con un paño seco. Si quieres protegerlos más, usa fundas transparentes para la sobrecubierta.'],
 ['05 nov 2026', 'Tienda', 'Preventas: qué son y cómo funcionan', 'Una preventa te permite reservar un tomo antes de que llegue a nuestro almacén. Pagas al hacer el pedido y lo despachamos apenas llega. Puedes filtrarlas en el catálogo con la opción Preventa en Disponibilidad.']
];
const INFO = {
 historia: {t:'Nuestra historia', i:'Manga, manhwa y manhua originales, de lectores para lectores.', h: `
  <p>Kitsune Books nació en 2024 como un grupo de amigos que se cansó de buscar tomos originales en veinte tiendas distintas. Empezamos con una mesa en una feria de cómics y hoy enviamos a todo el Perú.</p>
  <p>Trabajamos con editoriales oficiales como Ivrea, Planeta Cómic, Norma Editorial y Panini Manga, para que cada tomo que llegue a tu casa sea original y esté en buen estado.</p>
  ${cardsHTML([['Nuestra misión','Acercar el manga, el manhwa y el manhua a más personas en el Perú, con precios claros y envíos confiables.'],['Lo que ofrecemos','Un catálogo en crecimiento, preventas, colecciones por temática y atención personalizada por WhatsApp.'],['Nuestros valores','Productos originales, respeto por los autores y una comunidad amable para todas las edades.']])}
  <h2>Kitsune en números</h2>
  ${cardsHTML([['20 títulos','Disponibles para empezar o completar tu colección.'],['3 categorías','Manga, manhwa y manhua.'],['Todo el Perú','Enviamos a domicilio y también puedes recoger en Lima.']])}
  <button class="btn" data-go="catalog" data-cat="Manga">Explorar el catálogo</button>` },
 blog: {t:'Blog', i:'Novedades, guías y recomendaciones para lectores de manga, manhwa y manhua.', h: POSTS.map(p => `<details class="qa post"><summary>${p[2]}</summary><p><small>${p[0]} · ${p[1]}</small></p><p>${p[3]}</p></details>`).join('') },
 contacto: {t:'Contacto', i:'Escríbenos y te respondemos en menos de 24 horas.', h: `<div class="contact"><div>
  ${cardsHTML([['WhatsApp','<a href="https://wa.me/51900000000" target="_blank" rel="noopener noreferrer">+51 900 000 000</a>'],['Correo','<a href="mailto:hola@kitsunebooks.pe">hola@kitsunebooks.pe</a>'],['Horario de atención','Lunes a sábado, de 9:00 a 19:00'],['Recojo en tienda','Av. Larco 1234, Miraflores, Lima']])}</div>
  <form class="iform" id="contactForm" novalidate><h3>Envíanos un mensaje</h3>
  <label>Nombre completo*<input id="c_nom" placeholder="Tu nombre"></label>
  <label>Correo electrónico*<input id="c_mail" type="email" placeholder="tu@email.com"></label>
  <label>Motivo<select id="c_mot"><option>Consulta sobre un producto</option><option>Estado de mi pedido</option><option>Cambios y devoluciones</option><option>Otro</option></select></label>
  <label>Mensaje*<textarea id="c_msg" placeholder="Cuéntanos en qué te ayudamos"></textarea></label>
  <button class="btn" type="submit">Enviar mensaje</button><p id="cMsg" class="err"></p></form></div>` },
 envios: {t:'Envíos', i:'Llegamos a todo el Perú, con seguimiento por correo.', h: `
  ${rowsHTML(['Opción','Tiempo','Costo'], [['Envío a domicilio','2 a 5 días hábiles','S/ 15.00'],['Recojo en tienda (Lima)','Desde el día siguiente al pedido','Gratis']])}
  <h2>Cómo enviamos tu pedido</h2>
  <ol class="ilist"><li>Confirmamos tu pago y preparamos tu pedido con cuidado.</li><li>Los pedidos confirmados antes de las 2:00 p. m. se despachan el mismo día.</li><li>Te enviamos un correo con el código de seguimiento.</li><li>Recibes tu pedido en la dirección que indicaste.</li></ol>
  <p>Las preventas se envían apenas llega el tomo a nuestro almacén. Si tu pedido mezcla productos en stock y preventas, te avisamos para enviarlos juntos o por separado.</p>
  <p>Tip: usa el cupón <b>ENVIOGRATIS</b> en Finalizar compra cuando esté disponible.</p>` },
 pagos: {t:'Métodos de pago', i:'Paga como prefieras, de forma 100% segura.', h: `
  ${cardsHTML([['Tarjeta de crédito o débito','Aceptamos VISA y Mastercard. El pago se confirma al instante.'],['Transferencia bancaria','Al finalizar tu compra te enviamos por correo los datos de la cuenta. Tu pedido se prepara cuando confirmamos el pago.'],['Yape o Plin','Te enviamos el número por correo para que pagues desde tu celular y nos mandes la captura.']])}
  <h2>Cupones de descuento</h2>
  ${rowsHTML(['Código','Beneficio'], [['KITSUNE10','10 % de descuento en tu compra'],['MANGA20','S/ 20 de descuento'],['ENVIOGRATIS','Envío gratis a domicilio']])}
  <p>Ingresa el código en Finalizar compra, en el recuadro de cupón.</p>` },
 cambios: {t:'Cambios y devoluciones', i:'Si algo no salió bien, lo resolvemos.', h: `
  ${cardsHTML([['7 días','Tienes 7 días calendario desde que recibes tu pedido para pedir un cambio o devolución.'],['Producto en buen estado','El tomo debe estar sin uso, sin marcas y con su empaque original.'],['Defectos de impresión','Si llega dañado o con páginas mal impresas, lo cambiamos sin costo.']])}
  <h2>Cómo pedir un cambio</h2>
  <ol class="ilist"><li>Escríbenos desde la página de Contacto con tu número de pedido y una foto del producto.</li><li>Te confirmamos si procede y cómo enviarlo.</li><li>Recibes tu cambio o el reembolso en 5 a 7 días hábiles.</li></ol>
  <p>Las preventas se pueden cancelar antes de que sean despachadas. Una vez enviadas, aplican las mismas condiciones.</p>
  <button class="btn" data-go="info" data-cat="contacto">Ir a Contacto</button>` },
 faq: {t:'Preguntas frecuentes', i:'Las dudas más comunes de nuestros lectores.', h: faqHTML([
  ['¿Los productos son originales?','Sí. Trabajamos con editoriales oficiales como Ivrea, Planeta Cómic, Norma Editorial y Panini Manga.'],
  ['¿Cuánto demora mi pedido?','El envío a domicilio tarda de 2 a 5 días hábiles. En Lima también puedes recoger tu pedido en tienda sin costo.'],
  ['¿Qué es una preventa?','Es un tomo que reservas antes de que llegue. Lo despachamos apenas lo recibimos. Los encuentras en Disponibilidad: Preventa.'],
  ['¿Cómo uso un cupón?','En Finalizar compra escribe el código en el recuadro de cupón y presiona Aplicar. Mira los cupones vigentes en Métodos de pago.'],
  ['¿Puedo cambiar un producto?','Sí, dentro de los 7 días de recibido y en buen estado. Revisa Cambios y devoluciones.'],
  ['¿Qué métodos de pago aceptan?','Tarjeta VISA o Mastercard, transferencia bancaria, Yape y Plin.'],
  ['¿Mis favoritos y mi carrito se guardan?','Sí, se guardan en tu navegador, así que los encuentras cuando vuelvas.'],
  ['¿Envían a provincias?','Sí, enviamos a todo el Perú.']]) },
 colecciones: {t:'Colecciones', i:'Selecciones por temática para descubrir tu próxima lectura.', h: `<div class="igrid">${COLL.map(collHTML).join('')}</div>` },
 merch: {t:'Merch', i:'Muy pronto: llaveros, pósters y más de tus series favoritas.', h: `
  ${cardsHTML([['Llaveros','Pequeños, coleccionables y perfectos para tu mochila.'],['Pósters','Para decorar tu cuarto con tus portadas favoritas.'],['Peluches','Personajes suaves para abrazar.'],['Ropa y accesorios','Polos, gorras y más.']])}
  <form class="iform" id="merchForm" novalidate><h3>Avísame cuando llegue</h3><label>Correo electrónico*<input id="m_mail" type="email" placeholder="tu@email.com"></label><button class="btn" type="submit">Avísame</button><p id="mMsg" class="err"></p></form>` }
};
function renderInfo(key) {
  const x = INFO[key] || INFO.historia;
  $('#info-view').innerHTML = `<p class="crumb">Inicio &gt; ${x.t}</p><h1>${x.t}</h1><p class="muted">${x.i}</p><div class="ibody">${x.h}</div>`;
  const ok = /^\S+@\S+\.\S+$/;
  if ($('#contactForm')) $('#contactForm').onsubmit = e => { e.preventDefault();
    const ids = ['c_nom', 'c_mail', 'c_msg']; let good = true;
    ids.forEach(i => { const el = $('#' + i), v = el.value.trim() && (i !== 'c_mail' || ok.test(el.value)); el.classList.toggle('invalid', !v); if (!v) good = false; });
    const m = $('#cMsg'); m.className = good ? 'ok' : 'err';
    m.textContent = good ? '¡Gracias! Recibimos tu mensaje y te responderemos en menos de 24 horas.' : 'Completa los campos marcados.';
    if (good) e.target.reset(); };
  if ($('#merchForm')) $('#merchForm').onsubmit = e => { e.preventDefault();
    const el = $('#m_mail'), v = ok.test(el.value); el.classList.toggle('invalid', !v);
    const m = $('#mMsg'); m.className = v ? 'ok' : 'err'; m.textContent = v ? '¡Listo! Te avisaremos cuando lleguen los productos de merch.' : 'Escribe un correo válido.';
    if (v) e.target.reset(); };
}

// ---------- Hero: carrusel de banners con animaciones ----------
const HERO = [
 {img:'imagenes/banners/banner-navidad.jpg', pos:'100% 50%', mp:'75% 50%', k:'Nuevos mundos, mismas emociones', t:'Manga, manhwa y manhua en un solo lugar', b:'Ver catálogo', a:'data-go="catalog" data-cat="Manga"'},
 {img:'imagenes/banners/banner-onepiece.jpg', pos:'100% 50%', mp:'75% 50%', k:'Aventura sin límites', t:'Zarpa con One Piece', b:'Ver One Piece', a:'data-go="product" data-id="12"'},
 {img:'imagenes/banners/banner-haikyuu.jpg', pos:'65% 50%', mp:'55% 50%', k:'Deportes', t:'Vive el vóley con Haikyū!!', b:'Ver Haikyū!!', a:'data-go="product" data-id="7"'},
 {img:'imagenes/banners/banner-demon-slayer.jpg', pos:'100% 50%', mp:'85% 50%', k:'Últimas unidades', t:'Demon Slayer: asegura tu tomo', b:'Ver Demon Slayer', a:'data-go="product" data-id="14"'}
];
(function initHero() {
  const hero = $('#hero'); if (!hero) return;
  const box = $('#heroSlides'), txt = $('#heroTxt'), dots = $('#heroDots'), prog = $('#heroProg');
  box.innerHTML = HERO.map((s, i) => `<img class="slide${i ? '' : ' on'}" src="${s.img}" alt="" style="object-position:${s.pos};--mp:${s.mp}"${i ? ' loading="lazy"' : ''}>`).join('');
  dots.innerHTML = HERO.map((s, i) => `<button type="button" aria-label="Ir al banner ${i + 1}"${i ? '' : ' class="on"'}></button>`).join('');
  const slides = $$('#heroSlides .slide'), dbtns = $$('#heroDots button');
  let cur = 0;
  // La barra de progreso marca el tiempo de cada banner; al terminar su animación pasa al siguiente.
  const restart = () => { prog.classList.remove('run'); void prog.offsetWidth; prog.classList.add('run'); };
  function show(n) {
    cur = (n + HERO.length) % HERO.length;
    slides.forEach((s, i) => s.classList.toggle('on', i === cur));
    dbtns.forEach((d, i) => d.classList.toggle('on', i === cur));
    const s = HERO[cur];
    txt.innerHTML = `<small>${s.k}</small><h1>${s.t}</h1><button class="btn" ${s.a}>${s.b}</button>`;
    restart();
  }
  prog.addEventListener('animationend', () => show(cur + 1));
  $('#heroPrev').onclick = () => show(cur - 1);
  $('#heroNext').onclick = () => show(cur + 1);
  dbtns.forEach((d, i) => d.onclick = () => show(i));
  let x0 = null;
  hero.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive:true});
  hero.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
  restart();
})();

// ---------- Cuenta, filtros móviles y portadas reales ----------
$('#accBtn').onclick = () => { $('#modal').hidden = false; $('#overlay').hidden = false; };
$$('[data-tab]').forEach(t => t.onclick = () => { $$('[data-tab]').forEach(x => x.classList.toggle('on', x === t)); const reg = t.dataset.tab === 'reg';
  $('#nameRow').hidden = !reg; $('#authBtn').textContent = reg ? 'Crear cuenta' : 'Iniciar sesión'; $('#authMsg').textContent = ''; });
$('#authForm').onsubmit = e => { e.preventDefault(); $('#authMsg').textContent = $('#authBtn').textContent === 'Crear cuenta' ? '¡Cuenta creada! Ya puedes comprar.' : '¡Bienvenido de nuevo a Kitsune Books!'; };
$('#openFilters').onclick = () => { $('.filters').classList.add('open'); $('#overlay').hidden = false; };
$('#closeFilters').onclick = closeDrawer;

// id del producto -> [malId, búsqueda en AniList]
const MAL = {1:[113138,'Jujutsu Kaisen'],2:[116778,'Chainsaw Man'],3:[119161,'SPY×FAMILY'],4:[75989,'Boku no Hero Academia'],5:[103897,'Dr. STONE'],6:[98842,'Jibaku Shounen Hanako-kun'],7:[35243,'Haikyuu!!'],8:[33327,'Tokyo Ghoul'],9:[21,'Death Note'],10:[107562,'Kusuriya no Hitorigoto'],11:[756,'BANANA FISH'],12:[13,'One Piece'],13:[11,'NARUTO'],14:[96792,'Kimetsu no Yaiba'],15:[23390,'Shingeki no Kyojin'],16:[104565,'Tokyo卍Revengers'],17:[42,'Dragon Ball'],18:[121496,'Na Honjaman Level Up'],19:[122663,'Sin-ui Tap'],21:[139261,'Tian Guan Ci Fu']};
function paint() {
  renderHome(); renderDrawer(); renderFavs();
  if ($('#catalog-view').classList.contains('active')) renderCatalog();
  if ($('#product-view').classList.contains('active')) renderProduct(curProduct);
  if ($('#checkout-view').classList.contains('active') && $('#sumItems')) renderSummary();
}
async function fetchOfficialMangaCovers() {
  const ids = Object.keys(MAL);
  const query = 'query{' + ids.map(i => `m${i}:Media(search:${JSON.stringify(MAL[i][1])},type:MANGA){coverImage{extraLarge large}bannerImage}`).join('') + '}';
  try {
    const r = await fetch('https://graphql.anilist.co', {method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'}, body:JSON.stringify({query})});
    const d = (await r.json()).data || {};
    ids.forEach(i => { const m = d['m' + i]; if (m && m.coverImage) covers[i] = m.coverImage.extraLarge || m.coverImage.large; });
    banner = (d.m1 && d.m1.bannerImage) || (d.m14 && d.m14.bannerImage) || banner;
  } catch (err) { console.warn('AniList no disponible, usando Jikan', err); }
  const persist = () => { try { localStorage.setItem('kb_covers', JSON.stringify(covers)); localStorage.setItem('kb_banner', banner); } catch {} };
  persist(); paint();
  for (const i of ids.filter(i => !covers[i])) {   // respaldo: Jikan (máx. ~3 peticiones por segundo)
    try { const j = await (await fetch(`https://api.jikan.moe/v4/anime/${MAL[i][0]}`)).json(); const u = j.data && j.data.images.jpg.large_image_url; if (u) covers[i] = u; } catch {}
    await new Promise(res => setTimeout(res, 450));
  }
  persist(); paint();
}

buildFilters(); renderHome(); refresh(); paint(); fetchOfficialMangaCovers();
