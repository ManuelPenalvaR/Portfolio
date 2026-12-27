// Menú móvil. Sin JavaScript, los enlaces se muestran siempre.
const boton = document.querySelector('.menu');
const nav = document.querySelector('.nav');

function cerrar() {
  nav.classList.remove('open');
  boton.setAttribute('aria-expanded', 'false');
}

if (boton && nav) {
  boton.addEventListener('click', () => {
    const abierto = nav.classList.toggle('open');
    boton.setAttribute('aria-expanded', String(abierto));
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) cerrar(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { cerrar(); boton.focus(); }
  });
}
