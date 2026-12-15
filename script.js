const nav = document.querySelector(".site-nav");
// 只高亮有对应栏目的页内链接，跳过 CV.pdf 等文件链接。
const items = [...document.querySelectorAll('#navigation a[href^="#"]')]
  .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
  .filter(item => item.section);

function updateCurrentSection() {
  if (!nav || !items.length) return;
  const top = nav.offsetHeight;
  const threshold = top + Math.min(110, window.innerHeight * 0.2);
  let active = 0;
  items.forEach(({ section }, i) => {
    if (section.getBoundingClientRect().top <= threshold) active = i;
  });

  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (bottom && window.scrollY > 1 && Math.abs(items[active].section.getBoundingClientRect().top - top) > 2) {
    active = items.length - 1;
  }
  items.forEach(({ link }, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateCurrentSection, { passive: true });
window.addEventListener("resize", updateCurrentSection);
window.addEventListener("hashchange", updateCurrentSection);
window.addEventListener("pageshow", updateCurrentSection);
updateCurrentSection();
