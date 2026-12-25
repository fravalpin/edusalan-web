import './styles.css';
import { narratorVideos, documentaryVideos, televisionVideos, editingVideos } from './data/videos.js';
import { createYouTubeEmbedUrl } from './lib/youtube.js';

const base = import.meta.env.BASE_URL;

const gallery = document.querySelector('#narrator-gallery');
const dialog = document.querySelector('#video-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const player = document.querySelector('#video-player');
const closeButton = document.querySelector('.video-dialog__close');
let activeTrigger = null;

gallery.innerHTML = narratorVideos.map((video) => `
  <article class="video-card">
    <button class="video-card__button" type="button" data-video-id="${video.id}" data-video-title="${video.title}" aria-label="Reproducir ${video.title}">
      <img src="${base}${video.thumbnail.slice(1)}" alt="Portada del vídeo ${video.title}" width="1280" height="720" loading="lazy">
      <span class="play-button" aria-hidden="true"></span>
    </button>
    <div class="video-card__meta">
      <h3>${video.title}</h3>
      <span>Narrador</span>
    </div>
  </article>
`).join('');

const [featuredDocumentary, ...documentaryGridVideos] = documentaryVideos;
document.querySelector('#documentary-feature').innerHTML = `
  <button class="doc-feature__thumb" type="button" data-video-id="${featuredDocumentary.id}" data-video-title="${featuredDocumentary.title}" aria-label="Reproducir ${featuredDocumentary.title}">
    <img src="${base}${featuredDocumentary.thumbnail.slice(1)}" alt="Portada de ${featuredDocumentary.title}" width="1280" height="720" loading="lazy">
    <span class="play-button" aria-hidden="true"></span>
  </button>
  <div class="doc-feature__panel">
    <div>
      <p class="eyebrow">Serie documental · Netflix</p>
      <h3>${featuredDocumentary.title}</h3>
      <p>Edu Salán fue guionista y jefe de contenidos de la serie documental sobre Carlos Alcaraz.</p>
    </div>
    <button class="doc-feature__cta" type="button" data-video-id="${featuredDocumentary.id}" data-video-title="${featuredDocumentary.title}">
      Ver pieza <span aria-hidden="true">▶</span>
    </button>
  </div>
`;

document.querySelector('#documentary-grid').innerHTML = documentaryGridVideos.map((video) => `
  <article class="doc-card">
    <button class="doc-card__button" type="button" data-video-id="${video.id}" data-video-title="${video.title}" aria-label="Reproducir ${video.title}">
      <span class="doc-card__media">
        <img src="${base}${video.thumbnail.slice(1)}" alt="Portada de ${video.title}" width="1280" height="720" loading="lazy">
        <span class="play-button" aria-hidden="true"></span>
      </span>
      <span class="doc-card__meta">
        <span class="doc-card__title">${video.title}</span>
        <span class="doc-card__action">Ver pieza ↗</span>
      </span>
    </button>
  </article>
`).join('');

const [featuredTelevision, ...televisionListVideos] = televisionVideos;
document.querySelector('#tv-feature').innerHTML = `
  <button class="tv-feature__button" type="button" data-video-id="${featuredTelevision.id}" data-video-title="${featuredTelevision.title}" aria-label="Reproducir ${featuredTelevision.title}">
    <img src="${base}${featuredTelevision.thumbnail.slice(1)}" alt="Portada de ${featuredTelevision.title}" width="1280" height="720" loading="lazy">
    <span class="play-button" aria-hidden="true"></span>
  </button>
  <div class="tv-feature__meta">
    <h3>${featuredTelevision.title}</h3>
    <span>Ver pieza ↗</span>
  </div>
`;

document.querySelector('#tv-list').innerHTML = televisionListVideos.map((video) => `
  <article class="tv-row">
    <button class="tv-row__button" type="button" data-video-id="${video.id}" data-video-title="${video.title}" aria-label="Reproducir ${video.title}">
      <img src="${base}${video.thumbnail.slice(1)}" alt="Portada de ${video.title}" width="1280" height="720" loading="lazy">
      <span class="play-button" aria-hidden="true"></span>
    </button>
    <div class="tv-row__meta">
      <h3>${video.title}</h3>
      <span>Ver pieza ↗</span>
    </div>
  </article>
`).join('');

document.querySelector('#editing-mosaic').innerHTML = editingVideos.map((video) => `
  <article class="editing-card">
    <button class="editing-card__button" type="button" data-video-id="${video.id}" data-video-title="${video.title}" aria-label="Reproducir ${video.title}">
      <span class="editing-card__media">
        <img src="${base}${video.thumbnail.slice(1)}" alt="Portada de ${video.title}" width="1280" height="720" loading="lazy">
        <span class="play-button" aria-hidden="true"></span>
      </span>
      <span class="editing-card__meta">
        <span class="editing-card__title">${video.title}</span>
        <span class="editing-card__action">Ver pieza ↗</span>
      </span>
    </button>
  </article>
`).join('');

function scrollGallery(direction) {
  const card = gallery.querySelector('.video-card');
  if (!card) return;
  const gap = Number.parseFloat(getComputedStyle(gallery).columnGap) || 0;
  const distance = card.getBoundingClientRect().width + gap;
  gallery.scrollBy({ left: direction * distance, behavior: 'smooth' });
}

document.querySelectorAll('[data-scroll]').forEach((button) => {
  button.addEventListener('click', () => {
    scrollGallery(button.dataset.scroll === 'next' ? 1 : -1);
  });
});

gallery.addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  scrollGallery(event.key === 'ArrowRight' ? 1 : -1);
});

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-video-id]');
  if (!trigger) return;

  activeTrigger = trigger;
  const { videoId, videoTitle } = trigger.dataset;
  const iframe = document.createElement('iframe');
  iframe.src = createYouTubeEmbedUrl(videoId);
  iframe.title = `Reproductor: ${videoTitle}`;
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;

  dialogTitle.textContent = videoTitle;
  player.replaceChildren(iframe);
  dialog.showModal();
  document.body.classList.add('dialog-open');
});

closeButton.addEventListener('click', () => dialog.close());

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener('close', () => {
  player.replaceChildren();
  document.body.classList.remove('dialog-open');
  activeTrigger?.focus();
});
