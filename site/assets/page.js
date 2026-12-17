// Inner pages: reveal sections as they scroll in, and copy the email address.
document.documentElement.classList.remove("no-js");

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".rv").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.06 + "s";
  io.observe(el);
});

document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => {
  navigator.clipboard && navigator.clipboard.writeText(b.dataset.copy);
  const t = b.textContent;
  b.textContent = "Copied ✓";
  setTimeout(() => (b.textContent = t), 1600);
}));
