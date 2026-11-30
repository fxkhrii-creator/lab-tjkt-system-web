const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }));
}
document.querySelectorAll(".brand-logo").forEach(img => {
  const fallback = img.parentElement.querySelector(".brand-fallback");
  img.addEventListener("load", () => { if (fallback) fallback.style.display = "none"; });
  img.addEventListener("error", () => { img.style.display = "none"; });
});
document.querySelectorAll(".facility-photo img").forEach(img => {
  const fallback = img.parentElement.querySelector(".facility-photo-fallback");
  img.addEventListener("load", () => { if (fallback) fallback.style.display = "none"; });
  img.addEventListener("error", () => { img.style.display = "none"; });
  if (img.complete && img.naturalWidth > 0 && fallback) fallback.style.display = "none";
});
document.querySelectorAll(".image-slot img").forEach(img => {
  img.addEventListener("error", () => img.style.display = "none");
});
const input = document.getElementById("siteSearch");
const button = document.getElementById("searchButton");
function runSearch() {
  const term = input.value.trim().toLocaleLowerCase("id");
  const items = [...document.querySelectorAll(".searchable")];
  let found = 0;
  items.forEach(item => {
    const match = !term || item.innerText.toLocaleLowerCase("id").includes(term);
    item.hidden = !match;
    if (match) found++;
  });
  let note = document.getElementById("searchMessage");
  if (!note) {
    note = document.createElement("p");
    note.id = "searchMessage";
    note.className = "no-results";
    document.querySelector(".lab-section .wrap").appendChild(note);
  }
  note.textContent = term && found === 0 ? "Belum ada hasil yang cocok di halaman ini. Coba kata kunci lain." : (term ? `Ditemukan ${found} bagian yang cocok pada halaman beranda.` : "");
  note.hidden = !term || found > 0;
  if (term) document.getElementById("laboratorium").scrollIntoView({behavior:"smooth", block:"start"});
}
if (button && input) {
  button.addEventListener("click", runSearch);
  input.addEventListener("keydown", e => { if (e.key === "Enter") runSearch(); });
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav a");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
  }), {rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section => observer.observe(section));
}
