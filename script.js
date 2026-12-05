// ===== Fitur 1: Mode terang/gelap (tersimpan di localStorage) =====
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
function setTheme(t) {
  root.setAttribute("data-theme", t);
  themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || "dark");
themeBtn.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// ===== Fitur 2: Efek mengetik pada bagian Home =====
const roles = ["Mahasiswa Teknologi Informasi", "Web Developer", "Desainer", "Penulis Novel"];
const typed = document.getElementById("typed");
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (!deleting) { deleting = true; return setTimeout(type, 1200); }
  else if (c > 0) c--;
  else { deleting = false; r = (r + 1) % roles.length; }
  setTimeout(type, deleting ? 40 : 90);
}
type();

// ===== Fitur 3: Menu mobile =====
const menu = document.getElementById("menu");
document.getElementById("burger").addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

// ===== Fitur 4: Scroll-spy (menu aktif mengikuti bagian yang dilihat) =====
const sections = document.querySelectorAll("main section");
const links = document.querySelectorAll(".menu a");
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => spy.observe(s));

// ===== Fitur 5: Bar skill beranimasi saat terlihat =====
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelector("i").style.width = e.target.dataset.level + "%";
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll(".skill").forEach(s => skillObs.observe(s));

// ===== Fitur 6: Tab Experience / Achievement =====
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// ===== Fitur 7: Filter portofolio =====
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".card").forEach(card => {
      card.classList.toggle("hide", btn.dataset.f !== "all" && card.dataset.cat !== btn.dataset.f);
    });
  });
});

// ===== Fitur 8: Modal detail proyek =====
const modal = document.getElementById("modal");
document.querySelectorAll(".card .link").forEach(btn => {
  btn.addEventListener("click", () => {
    const d = btn.closest(".card").dataset;
    document.getElementById("mTitle").textContent = d.title;
    document.getElementById("mDesc").textContent = d.desc;
    document.getElementById("mTech").textContent = d.tech;
    modal.hidden = false;
  });
});
const closeModal = () => (modal.hidden = true);
document.getElementById("mClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

// ===== Fitur 9: Validasi formulir kontak =====
const form = document.getElementById("form");
function check(id, errId, ok, msg) {
  const el = document.getElementById(id);
  document.getElementById(errId).textContent = ok ? "" : msg;
  el.classList.toggle("bad", !ok);
  return ok;
}
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const email = document.getElementById("fEmail").value.trim();
  const msg = document.getElementById("fMsg").value.trim();
  const a = check("fName", "eName", name.length >= 3, "Nama minimal 3 huruf.");
  const b = check("fEmail", "eEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Masukkan email yang valid, contoh: nama@email.com.");
  const c = check("fMsg", "eMsg", msg.length >= 10, "Pesan minimal 10 karakter.");
  const ok = document.getElementById("formOk");
  ok.hidden = !(a && b && c);
  if (a && b && c) form.reset();
});

// ===== Fitur 10: Tombol kembali ke atas =====
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => { toTop.hidden = window.scrollY < 400; });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();
