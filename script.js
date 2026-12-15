const nav = document.querySelector(".site-nav");
const links = [...document.querySelectorAll("#navigation a")];
const sections = links.map(link => document.querySelector(link.hash));

function updateCurrentSection() {
  const top = nav.offsetHeight;
  const threshold = top + Math.min(110, window.innerHeight * 0.2);
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= threshold) active = i;
  });

  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (bottom && window.scrollY > 1 && Math.abs(sections[active].getBoundingClientRect().top - top) > 2) {
    active = sections.length - 1;
  }
  links.forEach((link, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateCurrentSection, { passive: true });
window.addEventListener("resize", updateCurrentSection);
window.addEventListener("hashchange", updateCurrentSection);
window.addEventListener("pageshow", updateCurrentSection);
updateCurrentSection();

