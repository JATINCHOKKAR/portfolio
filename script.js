const menuButton = document.querySelector('.menu-btn');
const menu = document.querySelector('#nav-menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { setMenu(false); menuButton.focus(); } });
const backToTop = document.querySelector('.scroll-up-btn');
function updateScroll() { backToTop.classList.toggle('show', window.scrollY > 500); }
window.addEventListener('scroll', updateScroll, {passive:true});
updateScroll();
document.querySelector('#year').textContent = new Date().getFullYear();
