const header = document.querySelector("header");
const hero = document.querySelector(".hero");
window.addEventListener("scroll", () => {
  const altezzaHero = hero.offsetHeight;
  if (window.scrollY > altezzaHero) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
