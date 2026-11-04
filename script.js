/* =========================================================
   CONTATO — troque aqui
   ========================================================= */
const WHATSAPP = "5582988200105"; // número do link da bio do Instagram

const $ = (s, el = document) => el.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

/* links de WhatsApp com mensagem pronta */
document.querySelectorAll(".js-wa").forEach((a) => {
  a.href = wa(a.dataset.msg || "Olá, Espaço Liv Sá!");
  a.target = "_blank"; a.rel = "noopener";
});

document.body.classList.add("ready");

/* scroll suave no computador */
let lenis = null;
if (window.Lenis && fine && !reduce) {
  lenis = new Lenis({ duration: 1.2 });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    const t = document.querySelector(a.getAttribute("href"));
    if (!t) return;
    e.preventDefault();
    lenis.scrollTo(t, { offset: -70 });
  });
}

/* nav: fica sólida ao rolar; menu do celular */
{
  const nav = $("#nav"), burger = $("#burger"), links = $("#links");
  const sync = () => nav.classList.toggle("solid", scrollY > 40);
  addEventListener("scroll", sync, { passive: true }); sync();
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => { if (e.target.tagName === "A") { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });
}

/* entrada dos blocos */
{
  const targets = document.querySelectorAll(".nt-card, .casa-head > *, .cz-wine > *, .cz-menu > *, .ev-text > *, .agenda > *, .rv-list blockquote, .rv-score, .vs-text > *, .vs-map, .nt-head > *");
  targets.forEach((el) => el.classList.add("rv"));
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in"); io.unobserve(en.target);
  }), { rootMargin: "0px 0px -10% 0px" });
  targets.forEach((el) => io.observe(el));
  io.observe($(".ev-photo"));
}

/* a casa: fotos em alturas diferentes (parallax leve) */
if (!reduce) {
  const figs = [...document.querySelectorAll(".g[data-speed]")];
  const frame = () => figs.forEach((f) => {
    const r = f.getBoundingClientRect();
    const d = (r.top + r.height / 2 - innerHeight / 2) * +f.dataset.speed;
    f.style.transform = `translateY(${d.toFixed(1)}px)`;
  });
  addEventListener("scroll", () => requestAnimationFrame(frame), { passive: true }); frame();
}

/* 200 rótulos: contador */
{
  const el = $("#countWine");
  const io = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return;
    io.disconnect();
    if (reduce) { el.textContent = "200"; return; }
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 1600);
      el.textContent = Math.round(200 * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, { threshold: .6 });
  io.observe(el);
}

/* eventos: monta a mensagem do orçamento */
{
  const type = $("#evType"), people = $("#evPeople"), date = $("#evDate"), send = $("#evSend");
  const build = () => {
    const d = date.value ? date.value.split("-").reverse().join("/") : "a combinar";
    send.href = wa(`Olá! Quero fazer um evento no Espaço Liv Sá.\nTipo: ${type.value}\nConvidados: ${people.value || "a definir"}\nData: ${d}`);
    send.target = "_blank"; send.rel = "noopener";
  };
  [type, people, date].forEach((el) => el.addEventListener("input", build));
  build();
}

/* cor por seção: a cor nova sobe (ou desce) como cortina */
{
  // só tons de verde escuro, do quase preto ao verde do logo (mesma lógica da paleta azul do portfólio)
  const COLORS = { g0: "#040d08", g1: "#0a1c12", g2: "#0f2f1d", g3: "#163d27" };
  const base = $("#bgBase"), wipe = $("#bgWipe");
  let current = "g0", prevY = scrollY, down = true, timer = null;
  const set = (t) => {
    if (!COLORS[t] || t === current) return;
    current = t;
    document.documentElement.style.setProperty("--bg-now", COLORS[t]);
    clearTimeout(timer);
    wipe.className = "bg-wipe" + (down ? "" : " from-top");
    wipe.style.background = COLORS[t];
    void wipe.offsetWidth;
    wipe.classList.add("go");
    timer = setTimeout(() => { base.style.background = COLORS[t]; wipe.className = "bg-wipe"; }, reduce ? 0 : 860);
  };
  addEventListener("scroll", () => { if (scrollY !== prevY) down = scrollY > prevY; prevY = scrollY; }, { passive: true });
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) set(en.target.dataset.theme); }), { rootMargin: "-50% 0px -50% 0px" });
  document.querySelectorAll("[data-theme]").forEach((el) => io.observe(el));
}
