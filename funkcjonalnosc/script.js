{
  const P = [
    {
      title: 'Przystanek Duży Pokój',
      tags: '(01) Realizacja · online · sala na imprezy i klub · Poznań',
      lead: 'Strona sali na imprezy i klubu pod rondem Kaponiera, która sprzedaje wynajem sali i pokazuje, czym żyje to miejsce.',
      imgs: [['design/img/przystanek-start.jpg','Strona główna z galerią zdjęć sali'],['design/img/przystanek-rezerwacje.jpg','Kalendarz i formularz rezerwacji'],['design/img/przystanek-r4b4n.jpg','Podstrona kolektywu r4b4n']],
      cols: [
        ['Wyzwanie', '<p>Jedna sala, wiele scenariuszy: urodziny, koncerty, DJ sety, turnieje darta. Strona musiała w kilka sekund pokazać klimat miejsca, odpowiedzieć na pytania o wynajem i zastąpić umawianie terminów przez telefon.</p>'],
        ['Rozwiązanie', '<ul><li>Kalendarz rezerwacji: zajęte dni na pomarańczowo, wydarzenia na zielono, prośba o termin w trzech krokach</li><li>Galeria 12 zdjęć, oferta, opinie z Google, wydarzenia z zapisami na listę gości</li><li>Podstrona r4b4n z kalendarzem, galerią i cyklem 2FACES</li><li>Tryb ciemny, RODO i zgoda na analizę ruchu</li></ul>'],
        ['Mój zakres', '<p>Wszystko: projekt graficzny, kod, system rezerwacji, publikacja, teksty i grafiki wydarzeń.</p><p class="mono">HTML · CSS · JS · Supabase · EmailJS · GitHub</p>']
      ],
      link: '<a class="btn" href="#case" data-close>Pełne case study z danymi ↓</a> <a class="btn btn--ghost" href="https://przystanekduzypokoj.pl" target="_blank" rel="noopener">przystanekduzypokoj.pl ↗</a>'
    },
    {
      title: 'kawka pusta',
      tags: '(02) Koncept · kawiarnia · brutalizm · gra 8-bit',
      lead: 'Koncept strony kawiarni, którą zapamiętujesz po jednej wizycie: surowy układ, plakatowe ilustracje i mini gra, w której zbierasz punkty na prawdziwą kawę.',
      imgs: [['design/img/kawka-start.jpg','Strona główna kawka pusta'],['design/img/kawka-losuj.jpg','Sekcja Losuj kawę'],['design/img/kawka-gra.jpg','Gra Kawka Dash']],
      cols: [
        ['Pomysł i dlaczego', '<p>Kawiarnia, która stawia na charakter zamiast ozdobników. Moodboard dał elektryczny niebieski, beż, żółte akcenty i metki jak z opakowań. Brutalizm, bo mała kawiarnia konkuruje zapamiętywalnością, nie budżetem reklamowym.</p>'],
        ['Decyzje', '<ul><li>Menu jak surowa tabela: cena zawsze w tej samej kolumnie, porównanie bez szukania</li><li>„Losuj kawę”: zdejmuje z gościa decyzję i skraca stanie przy ladzie</li><li>Gra Kawka Dash: powód, żeby wrócić na stronę; punkty wymienia się na kawę i ciasto</li><li>Spójny cennik nagród: koszt = punkty w grze × 20, więc droższy napój jest też droższą nagrodą</li></ul>'],
        ['Mój zakres', '<p>Kierunek artystyczny i moodboard, identyfikacja, układ strony, ilustracje, mechanika i ekonomia gry, teksty.</p>']
      ],
      link: '<a class="btn" href="kawka-pusta/index.html" target="_blank" rel="noopener">Otwórz stronę kawka pusta ↗</a>'
    }
  ];
  const dlg = document.getElementById('dlg');
  const $ = id => document.getElementById(id);
  let cur = 0;
  function show(i, img) {
    cur = i; const p = P[i];
    $('dlg-t').textContent = p.title;
    $('dlg-tags').textContent = p.tags;
    $('dlg-lead').textContent = p.lead;
    $('dlg-shots').innerHTML = p.imgs.map(([s,a]) => `<img src="${s}" alt="${a}">`).join('');
    $('dlg-cols').innerHTML = p.cols.map(([h,b]) => `<div><span class="mono">${h}</span>${b}</div>`).join('');
    $('dlg-link').innerHTML = p.link;
    if (!dlg.open) dlg.showModal();
    const shot = $('dlg-shots').children[img || 0];
    requestAnimationFrame(() => { $('dlg-shots').scrollLeft = shot ? shot.offsetLeft - $('dlg-shots').offsetLeft : 0; dlg.scrollTop = 0; });
  }
  document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => show(+b.dataset.open, +b.dataset.img)));
  $('dlg-x').addEventListener('click', () => dlg.close());
  $('dlg-next').addEventListener('click', () => show((cur + 1) % P.length, 0));
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });

  const F = [['Otworzyli Rezerwacje',27],['Wybrali dzień',8],['Zaczęli formularz',1],['Wysłali prośbę',1]];
  $('funnel').innerHTML = F.map(([n,v]) => `<div class="frow"><span>${n}</span><div class="ftrack"><i style="width:${v/F[0][1]*100}%"></i></div><b>${v}</b></div>`).join('');
  const ba = $('ba'), r = $('ba-range');
  const set = v => ba.style.setProperty('--x', v + '%');
  r.addEventListener('input', () => set(r.value));
  set(r.value);
}

(() => {
  const box = document.querySelector('.void'); const cv = box && box.querySelector('canvas.dots'); if (!cv) return;
  const ctx = cv.getContext('2d'); const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const GAP = 26, R = 150; let W = 0, H = 0, dpr = 1, dots = [], mx = -999, my = -999, tx = -999, ty = -999, raf = 0, vis = true, t0 = performance.now();
  function size() {
    const b = box.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2); W = b.width; H = b.height;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); dots = [];
    for (let y = GAP / 2; y < H; y += GAP) for (let x = GAP / 2; x < W; x += GAP) dots.push({ x, y, ph: Math.random() * 6.28 });
    if (mq.matches) draw(0);
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    mx += (tx - mx) * 0.12; my += (ty - my) * 0.12;
    for (const d of dots) {
      const dx = d.x - mx, dy = d.y - my, dist = Math.hypot(dx, dy), k = Math.max(0, 1 - dist / R);
      const wob = mq.matches ? 0 : Math.sin(t / 1400 + d.ph) * 0.6;
      const push = k * k * 10, nx = dist ? dx / dist : 0, ny = dist ? dy / dist : 0;
      const x = d.x + nx * push + wob, y = d.y + ny * push;
      ctx.globalAlpha = 0.14 + k * 0.75; ctx.fillStyle = '#e23e57';
      ctx.beginPath(); ctx.arc(x, y, 1 + k * 1.6, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function loop(now) { draw(now - t0); raf = vis && !mq.matches ? requestAnimationFrame(loop) : 0; }
  function start() { if (!raf && vis && !mq.matches) raf = requestAnimationFrame(loop); }
  box.addEventListener('pointermove', e => { const b = box.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; if (mx < -900) { mx = tx; my = ty; } if (mq.matches) draw(0); });
  box.addEventListener('pointerleave', () => { tx = ty = -999; if (mq.matches) draw(0); });
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) start(); }).observe(box);
  document.addEventListener('visibilitychange', () => { vis = !document.hidden; if (vis) start(); });
  mq.addEventListener && mq.addEventListener('change', () => { size(); start(); });
  new ResizeObserver(size).observe(box); size(); start();
})();


/* Scramble text (GSAP ScrambleTextPlugin) – napis na górze i linki w menu */
(() => {
  if (!window.gsap || !window.ScrambleTextPlugin) return;
  gsap.registerPlugin(ScrambleTextPlugin);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const CH = 'abcdefghijklmnoprstuwyz0123456789#%&*/<>_';
  const el = document.querySelector('.cursor .scramble');
  if (el) {
    const lines = ['tu jest pusto. na razie.', 'tu może być Twoja strona.'];
    let i = 0;
    const play = () => {
      if (calm.matches) return;
      i = (i + 1) % lines.length;
      gsap.to(el, { duration: 1.4, scrambleText: { text: lines[i], chars: CH, speed: 0.5, revealDelay: 0.2, newClass: 'sc' },
        onComplete: () => setTimeout(() => { el.textContent = lines[i]; }, 600) });
    };
    gsap.fromTo(el, { scrambleText: { text: '                        ', chars: CH } }, { duration: calm.matches ? 0 : 1.6, scrambleText: { text: lines[0], chars: CH, speed: 0.4, revealDelay: 0.3 } });
    setInterval(() => { if (!document.hidden) play(); }, 5000);
  }
  document.querySelectorAll('.nav ul a').forEach(a => {
    const t = a.textContent;
    a.addEventListener('mouseenter', () => { if (!calm.matches) gsap.to(a, { duration: 0.6, scrambleText: { text: t, chars: CH, speed: 0.6 }, overwrite: true }); });
  });
})();

/* Scramble text przy przewijaniu – tytuły sekcji, podpisy i etykiety; ponownie po najechaniu */
(() => {
  if (!window.gsap || !window.ScrambleTextPlugin || !('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrambleTextPlugin);
  const CH = 'abcdefghijklmnoprstuwyz0123456789#%&*/<>_';
  const sel = '.sec-title, .sec-top > .mono, .plan > .mono:first-child, .pres .mono, .ba-notes .mono, #faq summary, .hero-foot span';
  const els = [...document.querySelectorAll(sel)].filter(e => e.childElementCount === 0 && e.textContent.trim());
  const run = el => {
    if (el._sc) return; el._sc = true;
    const text = el.dataset.txt || (el.dataset.txt = el.textContent);
    const big = el.classList.contains('sec-title');
    el.setAttribute('aria-label', text);
    el.style.minHeight = el.offsetHeight + 'px';
    gsap.to(el, { duration: big ? 1.8 : 1.3, scrambleText: { text, chars: CH, speed: 0.35, revealDelay: big ? 0.35 : 0.2, tweenLength: false },
      onComplete: () => { el.textContent = text; el.style.minHeight = ''; el.removeAttribute('aria-label'); el._sc = false; } });
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { io.unobserve(en.target); run(en.target); } });
  }, { threshold: 0.25, rootMargin: '0px 0px -10% 0px' });
  els.forEach(e => { io.observe(e); e.addEventListener('mouseenter', () => run(e)); });
})();
