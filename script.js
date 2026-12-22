/* ===== EDIT THIS PART ===== */
const SITE = {
  email: "your@email.com",
  discord: "https://discord.com/users/1149022018109452378",
  videos: [ // YouTube ID is the part after v= in the link
    {id: "IqEMoUC0HqM", title: "Showreel 2026", type: "Showreel"},
    {id: "IqEMoUC0HqM", title: "Your video title", type: "Gaming montage"},
    {id: "IqEMoUC0HqM", title: "Your video title", type: "Motion graphics"}
  ],
  ticker: ["Gaming montages","Motion graphics","Thumbnails","Discord setup","Minecraft packs"]
};
/* ========================== */
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

// contact + ticker + videos from SITE
$("#mail").href = "mailto:" + SITE.email; $("#disc").href = SITE.discord; $("#disc").target = "_blank";
$("#marq").innerHTML = [0, 1].map(() => SITE.ticker.map((t, i) => i % 2 ? `<i>${t}</i>` : `<span>${t}</span>`).join("")).join("");
$("#vids").innerHTML = SITE.videos.map((v, i) => `<article class="vid" data-r style="--d:${i * .1}s">
  <button class="shot" data-id="${v.id}" aria-label="Play ${v.title}"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt=""><span class="play">&#9654;</span></button>
  <h3>${v.title}</h3><small>${v.type}</small></article>`).join("");
$$(".shot").forEach(b => b.onclick = () => {
  const f = document.createElement("iframe");
  f.src = `https://www.youtube.com/embed/${b.dataset.id}?autoplay=1`; f.allow = "autoplay; fullscreen"; f.allowFullscreen = true; f.title = "Video player";
  b.replaceWith(f);
});

// hero letters
const big = $(".big"); big.innerHTML = [...big.textContent].map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");

// menu
const nav = $("#nav"), menu = $("#menu");
menu.onclick = () => { const o = nav.classList.toggle("open"); menu.textContent = o ? "Close" : "Menu"; menu.setAttribute("aria-expanded", o); };
nav.onclick = e => { if (e.target.tagName === "A") { nav.classList.remove("open"); menu.textContent = "Menu"; } };

// reveals + count-up
const count = el => { const end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
  const tick = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick); };
  calm ? el.textContent = end + suf : requestAnimationFrame(tick); };
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) {
  e.target.classList.add("in"); $$("[data-count]", e.target).forEach(count); io.unobserve(e.target); } }), {threshold: .15});
$$("[data-r],.mask").forEach(el => io.observe(el));

// scroll progress + avatar drift
const bar = $("#bar"), av = $("#avatar");
addEventListener("scroll", () => {
  const h = document.documentElement; bar.style.transform = `scaleX(${scrollY / (h.scrollHeight - innerHeight)})`;
  if (!calm) av.style.transform = `translateY(${scrollY * .15}px)`;
}, {passive: true});

if (fine && !calm) {
  // soft cursor
  const dot = $("#dot"); let x = 0, y = 0, cx = 0, cy = 0;
  addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; });
  (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; dot.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  document.addEventListener("mouseover", e => dot.classList.toggle("big", !!e.target.closest("a,button,.thumb")));
  // magnetic buttons
  $$(".mag").forEach(b => { b.onmousemove = e => { const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; };
    b.onmouseleave = () => b.style.transform = ""; });
  // 3D tilt on thumbnails
  $$(".thumb").forEach(t => { t.onmousemove = e => { const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    t.style.transform = `rotateY(${px * 14}deg) rotateX(${-py * 14}deg) scale(1.03)`; };
    t.onmouseleave = () => t.style.transform = ""; });
}
