const perguntas = document.querySelectorAll('.faq details');
perguntas.forEach(item => item.addEventListener('toggle', () => {
  if (item.open) perguntas.forEach(outro => {
    if (outro !== item) outro.open = false;
  });
}));

const barra = document.querySelector('aside');
const inicio = document.querySelector('.hero');
const planos = document.querySelector('#planos');
function atualizarBarra() {
  const area = planos.getBoundingClientRect();
  barra.hidden = inicio.getBoundingClientRect().bottom > 0 ||
    (area.top < innerHeight && area.bottom > 0);
}
addEventListener('scroll', atualizarBarra, {passive:true});
addEventListener('resize', atualizarBarra);
atualizarBarra();

const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('.album:not(.practice-album)').forEach(album => {
  let visivel = false;
  let ponteiroSobreAlbum = false;

  album.addEventListener('pointerenter', evento => {
    ponteiroSobreAlbum = evento.pointerType === 'mouse';
  });
  album.addEventListener('pointerleave', () => {
    ponteiroSobreAlbum = false;
  });

  new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting;
  }, { threshold: 0.25 }).observe(album);

  setInterval(() => {
    const emLeitura = ponteiroSobreAlbum || album.contains(document.activeElement);
    if (!visivel || document.hidden || movimentoReduzido.matches || emLeitura) return;

    const limite = album.scrollWidth - album.clientWidth;
    if (album.scrollLeft >= limite - 2) {
      album.scrollTo({ left: 0, behavior: 'instant' });
      return;
    }

    const [primeira, segunda] = album.children;
    album.scrollBy({ left: segunda.offsetLeft - primeira.offsetLeft, behavior: 'smooth' });
  }, 6200);
});

const carrosselDeFotos = document.querySelector('.practice-album');
const trilho = document.createElement('div');
trilho.className = 'practice-track';

const fotos = document.createElement('div');
fotos.className = 'practice-group';
fotos.append(...carrosselDeFotos.children);

const repeticao = fotos.cloneNode(true);
repeticao.classList.add('practice-copy');
repeticao.setAttribute('aria-hidden', 'true');
repeticao.querySelectorAll('img').forEach(img => { img.alt = ''; });

trilho.append(fotos, repeticao);
carrosselDeFotos.append(trilho);

new IntersectionObserver(([entrada]) => {
  if (entrada.isIntersecting) {
    trilho.querySelectorAll('img[loading=lazy]').forEach(img => { img.loading = 'eager'; });
  }
  carrosselDeFotos.classList.toggle('in-view', entrada.isIntersecting);
}, { rootMargin: '120px 0px' }).observe(carrosselDeFotos);
