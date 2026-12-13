// Ardem Jewellery: hash router and page templates. No build step, no dependencies.
import { CATEGORIES, RING_SUBS, PRODUCTS, byCode, img } from './products.js?v=20261213a';

// Business details. Empty values show as a highlighted [PLACEHOLDER] on the site until filled in.
export const SITE = {
  whatsapp: '',   // international format, digits only, e.g. '905321234567'. Empty: WhatsApp asks the visitor to pick a contact.
  whatsappLabel: '', // how the number is shown, e.g. '+90 532 123 45 67'
  instagram: '',  // full profile URL
  address: '',
  hours: '',
  replyTime: '',  // e.g. 'birkaç saat'
};

const YT = 'https://www.youtube.com/@Ardemjewellery';
const VIDEOS = [
  ['2pmpJWbVUCQ', '10 karat pırlanta tektaşın üretim süreci'],
  ['I0kvhrQToDE', '5 karat oval yüzük: çizimden cilaya yolculuk'],
  ['S8Wo4v9iPh8', 'Tria kolye: üç taşın ışıltısı'],
  ['rf5C2qrPe18', 'Altın harf üzerinde mikro mıhlama'],
];

export const waLink = (text) => `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const askText = (p) => `Merhaba, ${p.name} (${p.code}) hakkında bilgi almak istiyorum.`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const ph = (v, label) => (v ? esc(v) : `<span class="ph">[${label}]</span>`);
const catOf = (p) => CATEGORIES.find((c) => c.cat === p.cat);
const ctText = (ct) => (ct == null ? '' : `${ct.toFixed(2)} ct`);

const WA = (size = 18) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/></svg>`;
const PLAY = '<svg aria-hidden="true" width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="25" fill="rgba(16,14,12,0.7)" stroke="#d2ab74"/><path d="M21 17l14 9-14 9z" fill="#d2ab74"/></svg>';
const btnWa = (label, text, cls = 'btn btn--fill') => `<a class="${cls}" href="${esc(waLink(text))}" target="_blank" rel="noopener">${WA()}${label}</a>`;

const videoCard = ([id, title]) => `
  <a class="video" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">
    <span><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="270">${PLAY}</span>
    <b>${title}</b>
  </a>`;

const card = (p) => `
  <article class="card">
    <a href="#/urun/${p.code}" tabindex="-1" aria-hidden="true"><img src="${img(p)}" alt="" loading="lazy" width="480" height="600"></a>
    <div class="row">
      <h3><a href="#/urun/${p.code}">${esc(p.name)}</a></h3>
      <a class="wa-round" href="${esc(waLink(askText(p)))}" target="_blank" rel="noopener" aria-label="${esc(p.name)} için WhatsApp'tan sorun">${WA()}</a>
    </div>
    <span class="meta">${[p.gold, ctText(p.ct)].filter(Boolean).join(' · ')}</span>
    <span class="code">${p.code}</span>
  </article>`;

/* ---------- pages ---------- */

function home() {
  const hero = byCode('ES004041');
  const sig = byCode('AR002404');
  return `
  <div class="wrap"><section class="hero">
    <div class="stack">
      <p class="eyebrow">Doğal pırlanta · El işçiliği</p>
      <h1>Zaman geçer,<br><em>değer kalır.</em></h1>
      <p class="lead">Geleneksel ustalığı özgün tasarım ve günümüz teknolojisiyle buluşturuyor, nesilden nesile aktarılacak mücevherler üretiyoruz.</p>
      <div class="actions">${btnWa("WhatsApp'tan yazın", 'Merhaba, Ardem mücevherleri hakkında bilgi almak istiyorum.')}<a class="ulink" href="#/koleksiyonlar">Koleksiyonu keşfedin</a></div>
    </div>
    <div class="hero__img">
      <img src="${img(hero)}" alt="Mermer üzerinde pembe gülün yanında beyaz altın pırlanta tektaş yüzük" width="960" height="1200" fetchpriority="high">
      <div class="feature-card"><span>ÖNE ÇIKAN</span><strong>${esc(hero.name)}</strong><a href="#/urun/${hero.code}">İNCELEYİN →</a></div>
    </div>
  </section></div>

  <section id="koleksiyonlar" class="lt sec"><div class="wrap">
    <div class="head-row"><div class="stack" style="gap:14px"><p class="eyebrow">Koleksiyonlar</p><h2>Hayatın her anına eşlik eden mücevherler</h2></div>
      <a class="ulink" href="#/koleksiyon/yuzukler">Tüm parçalar</a></div>
    <div class="grid">${CATEGORIES.slice(0, 4).map((c) => `
      <a class="coll" href="#/koleksiyon/${c.id}">
        <img src="${img(byCode(c.cover))}" alt="" loading="lazy" width="480" height="600">
        <div><b>${c.name}</b><em>İNCELE →</em></div>
        <span>${c.blurb}</span>
      </a>`).join('')}
    </div>
  </div></section>

  <section class="signature">
    <img src="img/signature-kupe.webp" alt="Model üzerinde damla şelale pırlanta küpeler" loading="lazy" width="1200" height="423">
    <div>
      <p class="eyebrow">İmza tasarım</p>
      <h2>${esc(sig.name)}</h2>
      <p>Damla kesim pırlantalar su gibi akar. Kulağı saran üst kısım sayesinde damlalar her harekette serbestçe sallanır.</p>
      <a class="btn btn--line" href="${esc(waLink(askText(sig)))}" target="_blank" rel="noopener">Bu parçayı sorun</a>
      <a class="ulink" style="color:var(--text)" href="#/urun/${sig.code}">Ürün sayfası</a>
    </div>
  </section>

  <section id="atolye" class="sec"><div class="wrap">
    <div class="head-row"><div class="stack" style="gap:14px;max-width:640px"><p class="eyebrow">Atölyeden</p><h2>Çizimden cilaya</h2>
      <p class="lead">Tasarım sürecimizi, el işçiliğimizi ve değerli taşların mücevherle buluştuğu anı yakından izleyin.</p></div>
      <a class="ulink" href="${YT}" target="_blank" rel="noopener">Tüm videolar YouTube'da</a></div>
    <div class="videos">${VIDEOS.map(videoCard).join('')}</div>
  </div></section>

  <section class="lt sec"><div class="wrap about">
    <img src="img/p/es004036-2.webp" alt="Çiçek formlu pırlanta kolye" loading="lazy" width="650" height="890">
    <div class="stack">
      <p class="eyebrow">Hakkımızda</p>
      <h2>Nesilden nesile aktarılacak mücevherler</h2>
      <p class="lead">Ardem Jewellery, geleneksel ustalığı özgün tasarım ve günümüz teknolojisiyle harmanlayarak modern mücevherlere hayat veriyor. Her parça bir çizimle başlar, atölyemizde elde mıhlanır ve cilalanır.</p>
      <div class="pillars"><div><b>Tasarım</b><span>Her parça bir çizimle başlar</span></div><div><b>Ustalık</b><span>Elde mıhlama ve cila</span></div><div><b>Doğal taş</b><span>Pırlanta, yakut, zümrüt, safir</span></div></div>
      <a class="ulink" href="#/hakkimizda" style="align-self:flex-start">Hikâyemiz</a>
    </div>
  </div></section>

  ${contactBlock('h2')}`;
}

function contactBlock(h) {
  return `
  <section class="sec"><div class="wrap contact">
    <div class="stack">
      <p class="eyebrow">İletişim</p>
      <${h}>${h === 'h1' ? "Bize WhatsApp'tan ulaşın" : "WhatsApp'tan bize yazın"}</${h}>
      <p class="lead">Bir parça, ölçü ya da size özel bir tasarım hakkında sorunuz mu var? Mesaj atın, size bizzat dönelim.</p>
      <div class="info">
        <div><small>SHOWROOM</small>${ph(SITE.address, 'ADRESİNİZ')}</div>
        <div><small>ÇALIŞMA SAATLERİ</small>${ph(SITE.hours, 'ÇALIŞMA SAATLERİNİZ')}</div>
        <div><small>SOSYAL MEDYA</small><span><a href="${YT}" target="_blank" rel="noopener">YouTube</a> · ${SITE.instagram ? `<a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram</a>` : 'Instagram <span class="ph">[HESABINIZ]</span>'}</span></div>
      </div>
    </div>
    <div class="wa-card">
      <svg aria-hidden="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d2ab74" stroke-width="1.2"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.6"/></svg>
      <span class="num">${ph(SITE.whatsappLabel, 'WHATSAPP NUMARANIZ')}</span>
      <p>Butona dokunarak sohbet başlatın. İlgilendiğiniz parçanın adını ya da kodunu (örneğin AR002404) yazın; fotoğraf, video ve detayları gönderelim.</p>
      ${btnWa('Sohbet başlat', 'Merhaba, Ardem mücevherleri hakkında bir sorum var.')}
      <p style="font-size:14px">Genellikle ${ph(SITE.replyTime, 'YANIT SÜRESİ')} içinde yanıtlıyoruz.</p>
    </div>
  </div></section>`;
}

const filters = { sub: 'Tümü', metal: '', stone: '', sort: 'new', shown: 12 };

function category(c) {
  const all = PRODUCTS.filter((p) => p.cat === c.cat);
  const opts = (key) => [...new Set(all.map((p) => p[key]))].sort((a, b) => a.localeCompare(b, 'tr'));
  const metals = opts('metal'), stones = opts('stone');
  const metalName = { beyaz: 'Beyaz', rose: 'Rose', yesil: 'Yeşil' };
  const sel = (id, label, list, names = {}) => list.length < 2 ? '' : `
    <label>${label}<select data-f="${id}"><option value="">Tümü</option>${list.map((v) => `<option value="${esc(v)}"${filters[id] === v ? ' selected' : ''}>${esc(names[v] || v)}</option>`).join('')}</select></label>`;
  const pills = c.cat === 'yuzuk' ? `<div class="pills" role="group" aria-label="Alt kategori">${['Tümü', ...RING_SUBS].map((s) => {
    const n = s === 'Tümü' ? all.length : all.filter((p) => p.sub === s).length;
    return `<button type="button" data-sub="${s}" aria-pressed="${filters.sub === s}">${s} · ${n}</button>`;
  }).join('')}</div>` : '<div></div>';
  return `
  <div class="wrap">
    <nav class="crumbs" aria-label="Konum"><a href="#/">Ana sayfa</a><span aria-hidden="true">/</span><span>Koleksiyonlar</span><span aria-hidden="true">/</span><span>${c.name}</span></nav>
    <div class="cat-head">
      <div><h1>${c.name}</h1><p>${c.intro}</p></div>
      <nav class="cat-nav" aria-label="Kategoriler">${CATEGORIES.map((x) => `<a href="#/koleksiyon/${x.id}"${x === c ? ' aria-current="page"' : ''}>${x.name.toLocaleUpperCase('tr')}</a>`).join('')}</nav>
    </div>
    <div class="filters">
      ${pills}
      <div class="selects">
        ${sel('metal', 'ALTIN RENGİ', metals, metalName)}
        ${sel('stone', 'TAŞ', stones)}
        <label>SIRALA<select data-f="sort">
          <option value="new"${filters.sort === 'new' ? ' selected' : ''}>Öne çıkanlar</option>
          <option value="desc"${filters.sort === 'desc' ? ' selected' : ''}>Karat: büyükten küçüğe</option>
          <option value="asc"${filters.sort === 'asc' ? ' selected' : ''}>Karat: küçükten büyüğe</option>
        </select></label>
      </div>
    </div>
    <div id="results">${results(c)}</div>
  </div>
  <section class="lt sec"><div class="wrap cta">
    <div class="stack" style="gap:16px"><p class="eyebrow">Size özel tasarım</p><h2>Aradığınız parçayı birlikte çizelim</h2>
      <p class="lead">Kendi taşınız ya da aklınızdaki bir model için bize bir fotoğraf veya çizim gönderin.</p></div>
    ${btnWa("WhatsApp'tan gönderin", 'Merhaba, size özel bir tasarım hakkında konuşmak istiyorum.')}
  </div></section>`;
}

export function filterProducts(cat, f) {
  let list = PRODUCTS.filter((p) => p.cat === cat
    && (f.sub === 'Tümü' || cat !== 'yuzuk' || p.sub === f.sub)
    && (!f.metal || p.metal === f.metal)
    && (!f.stone || p.stone === f.stone));
  if (f.sort !== 'new') list = [...list].sort((a, b) => ((a.ct ?? -1) - (b.ct ?? -1)) * (f.sort === 'asc' ? 1 : -1));
  return list;
}

function results(c) {
  const list = filterProducts(c.cat, filters);
  if (!list.length) return '<p class="empty">Bu seçime uyan parça yok. Filtreleri değiştirin ya da bize WhatsApp\'tan yazın.</p>';
  return `<p class="count" aria-live="polite">${list.length} parça</p>
    <div class="cards">${list.slice(0, filters.shown).map(card).join('')}</div>
    ${list.length > filters.shown ? `<div class="more"><button type="button" class="btn btn--line" data-more>Daha fazla göster (${list.length - filters.shown})</button></div>` : ''}`;
}

function bindCategory(c) {
  const box = document.getElementById('results');
  const redraw = () => { box.innerHTML = results(c); };
  view.querySelectorAll('[data-sub]').forEach((b) => b.addEventListener('click', () => {
    filters.sub = b.dataset.sub; filters.shown = 12;
    view.querySelectorAll('[data-sub]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    redraw();
  }));
  view.querySelectorAll('[data-f]').forEach((s) => s.addEventListener('change', () => { filters[s.dataset.f] = s.value; filters.shown = 12; redraw(); }));
  box.addEventListener('click', (e) => { if (e.target.closest('[data-more]')) { filters.shown += 12; redraw(); } });
}

function product(p) {
  const c = catOf(p);
  const multi = p.ct != null && p.specs.filter(([, v]) => v.includes(' ct')).length > 1;
  const rows = [['Ürün kodu', p.code], ['Altın', p.gold]];
  for (const s of p.specs) { if (multi && s[0] === 'Taş rengi') rows.push(['Toplam karat', ctText(p.ct)]); rows.push(s); }
  const related = PRODUCTS.filter((x) => x.cat === p.cat && x !== p).slice(0, 3);
  const msg = askText(p);
  const one = { yuzuk: 'Yüzük', kupe: 'Küpe', kolye: 'Kolye', alyans: 'Alyans', bilezik: 'Bilezik' }[p.cat];
  const label = p.code === 'AR002404' ? `İmza tasarım · ${one}` : one;
  return `
  <div class="wrap">
    <nav class="crumbs" aria-label="Konum"><a href="#/">Ana sayfa</a><span aria-hidden="true">/</span><a href="#/koleksiyon/${c.id}">${c.name}</a><span aria-hidden="true">/</span><span>${esc(p.name)}</span></nav>
    <section class="product">
      <div class="gallery">
        ${p.imgs > 1 ? `<div class="thumbs" role="group" aria-label="Fotoğraflar">${Array.from({ length: p.imgs }, (_, i) => `
          <button type="button" data-img="${img(p, i + 1)}" aria-pressed="${i === 0}" aria-label="Fotoğraf ${i + 1}"><img src="${img(p, i + 1)}" alt="" width="76" height="76"></button>`).join('')}</div>` : ''}
        <img id="main-img" src="${img(p)}" alt="${esc(p.name)}" width="960" height="1200">
      </div>
      <div class="pinfo">
        <p class="eyebrow">${label}</p>
        <h1>${esc(p.name)}</h1>
        <p>${esc(p.desc)}</p>
        <div class="ask">
          ${btnWa("WhatsApp'tan sorun", msg)}
          <p>Mesajınız hazır gelir: “${esc(msg)}” Fiyat ve teslim bilgisini size WhatsApp'tan iletiyoruz.</p>
        </div>
        <table class="specs"><caption>ÜRÜN BİLGİLERİ</caption><tbody>
          ${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}
        </tbody></table>
      </div>
    </section>
  </div>
  ${p.code === 'AR002404' ? `
  <section class="sec" style="border-top:1px solid var(--line-soft)"><div class="wrap">
    <p class="eyebrow">Kullanım</p><h2 style="margin-top:14px">Küpe nasıl takılır?</h2>
    <p class="lead" style="margin-top:16px">Kulağı saran özel geçme sistemi sayesinde küpe gün boyu yerinde kalır.</p>
    <ol class="steps">
      <li><i aria-hidden="true">1</i><span><b>Delikten geçirin</b>İşaretli ucu kulak deliğinden geçirin.</span></li>
      <li><i aria-hidden="true">2</i><span><b>Yukarı kaldırın</b>Geçme kolu kulağın arkasında, üstte yerine oturur.</span></li>
      <li><i aria-hidden="true">3</i><span><b>Kulakta duruşu</b>Üst kısım kulağı sarar, damlalar serbestçe sallanır.</span></li>
    </ol>
  </div></section>` : ''}
  ${related.length ? `
  <section class="lt sec related"><div class="wrap">
    <div class="head-row"><h2>Bunları da beğenebilirsiniz</h2><a class="ulink" href="#/koleksiyon/${c.id}">Tüm ${c.name.toLocaleLowerCase('tr')}</a></div>
    <div class="cards">${related.map(card).join('')}</div>
  </div></section>` : ''}`;
}

function bindProduct() {
  const main = document.getElementById('main-img');
  view.querySelectorAll('[data-img]').forEach((b) => b.addEventListener('click', () => {
    main.src = b.dataset.img;
    view.querySelectorAll('[data-img]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));
}

function about() {
  const bespoke = byCode('AR002406');
  return `
  <section class="sec" style="padding-top:48px"><div class="wrap bespoke">
    <div class="stack">
      <p class="eyebrow">Hakkımızda</p>
      <h1>Geleneksel ustalık,<br><em>özgün tasarım.</em></h1>
      <p class="lead">Ardem Jewellery, geleneksel ustalığı özgün tasarım ve günümüz teknolojisiyle harmanlayarak modern mücevherlere hayat veriyor. Amacımız, hayatın her anına eşlik edecek ve nesilden nesile aktarılacak mücevherler üretmek.</p>
      <p class="lead"><span class="ph">[HİKÂYENİZ: kuruluş yılı, atölyenin bulunduğu şehir, markanın arkasındaki usta ya da aile.]</span></p>
    </div>
    <img src="img/logo.webp" alt="Ardem Jewellery logosu" width="860" height="680">
  </div></section>

  <section class="sec" style="background:var(--panel)"><div class="wrap">
    <p class="eyebrow">Atölyemizde</p><h2 style="margin-top:14px">Çizimden cilaya, her adım elde</h2>
    <div class="process">
      <div><i>01</i><b>Çizim</b><span>Her mücevher kâğıt üzerinde bir çizimle başlar; oranlar taşın kesimine göre belirlenir.</span></div>
      <div><i>02</i><b>Taş seçimi</b><span>Doğal pırlanta ve değerli taşlar renk ve berraklıklarına göre tek tek seçilir.</span></div>
      <div><i>03</i><b>Mıhlama</b><span>Taşlar atölyemizde elde, gerektiğinde mikro mıhlama ile yerine oturtulur.</span></div>
      <div><i>04</i><b>Cila</b><span>Son cila ile parça, nesilden nesile taşınacak hâline kavuşur.</span></div>
    </div>
  </div></section>

  <section class="sec"><div class="wrap bespoke">
    ${videoCard(VIDEOS[0])}
    <div class="stack">
      <p class="eyebrow">Size özel tasarım</p>
      <h2>Taşınıza özel bir yüzük</h2>
      <p class="lead">Müşterimizin 10.03 karatlık pırlantası için 18 ayar beyaz altından, altı pençe tırnaklı ve parmakta dönmeyecek bir yüzük tasarladık. Kendi taşınız ya da hayalinizdeki model için de aynı özeni gösteriyoruz.</p>
      <div class="actions">${btnWa("WhatsApp'tan konuşalım", 'Merhaba, kendi taşım için özel bir tasarım hakkında konuşmak istiyorum.')}<a class="ulink" href="#/urun/${bespoke.code}">Yüzüğü inceleyin</a></div>
    </div>
  </div></section>

  <section class="lt sec"><div class="wrap">
    <div class="head-row"><h2>Atölyeden videolar</h2><a class="ulink" href="${YT}" target="_blank" rel="noopener">YouTube kanalımız</a></div>
    <div class="videos">${VIDEOS.slice(1).map(videoCard).join('')}</div>
  </div></section>`;
}

function contact() {
  return `${contactBlock('h1').replace('class="sec"', 'class="sec" style="padding-top:48px"')}
  <div class="wrap" style="padding-bottom:96px"><div class="map">HARİTA · <span class="ph">[ADRES NETLEŞİNCE GOOGLE HARİTALAR EKLENECEK]</span></div></div>
  <section class="lt sec"><div class="wrap">
    <p class="eyebrow">Nasıl çalışıyoruz</p><h2 style="margin-top:14px">Sitede fiyat yok, size özel bilgi var</h2>
    <ol class="steps">
      <li><i aria-hidden="true">1</i><span><b>Parçayı seçin</b>Beğendiğiniz mücevherin adını ya da kodunu (örneğin AR002404) not edin.</span></li>
      <li><i aria-hidden="true">2</i><span><b>WhatsApp'tan yazın</b>Ürün sayfasındaki buton mesajınızı hazır olarak açar.</span></li>
      <li><i aria-hidden="true">3</i><span><b>Size özel bilgi alın</b>Fiyat, ölçü, fotoğraf ve video ekibimizden doğrudan size gelir.</span></li>
    </ol>
  </div></section>`;
}

/* ---------- router ---------- */

const view = document.getElementById('view');

function route() {
  const [, a = '', b = ''] = location.hash.replace(/^#/, '').split('/');
  let html, title = 'Ardem Jewellery · Zaman geçer, değer kalır.', nav = '', bind, anchor;
  const c = a === 'koleksiyon' && CATEGORIES.find((x) => x.id === b);
  const p = a === 'urun' && byCode(decodeURIComponent(b).toUpperCase());
  if (c) {
    if (view.dataset.cat !== c.id) Object.assign(filters, { sub: 'Tümü', metal: '', stone: '', sort: 'new', shown: 12 });
    html = category(c); title = `${c.name} · Ardem Jewellery`; nav = 'koleksiyon'; bind = () => bindCategory(c);
  } else if (p) {
    html = product(p); title = `${p.name} (${p.code}) · Ardem Jewellery`; nav = 'koleksiyon'; bind = bindProduct;
  } else if (a === 'hakkimizda') { html = about(); title = `Hakkımızda · Ardem Jewellery`; nav = a; }
  else if (a === 'iletisim') { html = contact(); title = `İletişim · Ardem Jewellery`; nav = a; }
  else { html = home(); if (a === 'atolye' || a === 'koleksiyonlar') { anchor = a; nav = a === 'atolye' ? a : 'koleksiyon'; } }
  view.dataset.cat = c ? c.id : '';
  view.innerHTML = html;
  document.title = title;
  document.querySelectorAll('[data-nav]').forEach((l) => (l.dataset.nav === nav ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current')));
  bind?.();
  const target = anchor && document.getElementById(anchor);
  if (target) target.scrollIntoView();
  else { scrollTo(0, 0); view.focus({ preventScroll: true }); }
}

// Fill the shared WhatsApp and Instagram links outside the views.
document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLink('Merhaba, Ardem mücevherleri hakkında bilgi almak istiyorum.'); a.target = '_blank'; a.rel = 'noopener'; });
if (SITE.instagram) document.querySelectorAll('[data-instagram]').forEach((a) => { a.href = SITE.instagram; a.target = '_blank'; a.rel = 'noopener'; });

addEventListener('hashchange', route);
route();
