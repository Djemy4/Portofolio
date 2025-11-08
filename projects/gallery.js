// Liste d'images — priorité aux images locales dans ../assets/
// Si ces fichiers n'existent pas, la galerie utilisera des placeholders en ligne.
const localImages = [
  '../assets/Djemi_01.png',
  '../assets/Djemi_02.jpg',
  '../assets/Djemi_03.png',
  '../assets/Djemi_04.png',
];

// fallback placeholders (en ligne) si les locales manquent
const placeholders = [
  'https://via.placeholder.com/600x400?text=Image+1',
  'https://via.placeholder.com/600x400?text=Image+2',
  'https://via.placeholder.com/600x400?text=Image+3',
   'https://via.placeholder.com/600x400?text=Image+4',
];

const galleryEl = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

function createThumb(src, index){
  const div = document.createElement('div');
  div.className = 'thumb';
  const img = document.createElement('img');
  img.src = src;
  img.alt = `Image ${index + 1}`;
  // si image locale échoue (404), on remplace par un placeholder
  img.onerror = () => {
    img.src = placeholders[index % placeholders.length];
  };
  div.appendChild(img);
  div.addEventListener('click', () => openLightbox(img.src, img.alt));
  return div;
}

function openLightbox(src, alt){
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  // petit timeout pour vider la source (préserve la mémoire)
  setTimeout(()=> lightboxImg.src = '', 200);
}

// Close on click outside image
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Close with Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// Remplir la galerie : on teste si les locales semblent disponibles en les ajoutant — les erreurs s'occupent du fallback.
const imagesToUse = localImages.length ? localImages : placeholders;
imagesToUse.forEach((src, i) => {
  galleryEl.appendChild(createThumb(src, i));
});
