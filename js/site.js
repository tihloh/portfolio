// The HTML partials are assembled at build time; this file only handles interactions.
window.scrollSlider = function scrollSlider(button, direction) {
  const slider = button.closest('[data-slider-container]')?.querySelector('[data-slider]');
  if (slider) slider.scrollBy({ left: direction * (slider.clientWidth * 0.8), behavior: 'smooth' });
};

let viewerTrigger = null;
window.openViewer = function openViewer(src) {
  const viewer = document.getElementById('imageViewer');
  const viewerImage = document.getElementById('viewerImage');
  if (!viewer || !viewerImage) return;
  viewerTrigger = document.activeElement;
  viewerImage.src = src;
  viewer.classList.replace('hidden', 'flex');
  document.body.style.overflow = 'hidden';
  viewer.querySelector('button')?.focus();
};

window.closeViewer = function closeViewer() {
  const viewer = document.getElementById('imageViewer');
  if (!viewer) return;
  viewer.classList.replace('flex', 'hidden');
  document.body.style.overflow = '';
  const image = document.getElementById('viewerImage');
  image?.removeAttribute('src');
  viewerTrigger?.focus();
  viewerTrigger = null;
};

document.getElementById('imageViewer')?.addEventListener('click', (event) => {
  if (event.target.id === 'imageViewer') window.closeViewer();
});
document.addEventListener('keydown', (event) => {
  const viewer = document.getElementById('imageViewer');
  if (!viewer || viewer.classList.contains('hidden')) return;
  if (event.key === 'Escape') window.closeViewer();
  if (event.key === 'Tab') { event.preventDefault(); viewer.querySelector('button')?.focus(); }
});

const fireflies = document.getElementById('fireflies');
if (fireflies && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    if (fireflies.children.length >= 20) return;
    const el = document.createElement('div');
    const life = 3000 + Math.random() * 4000;
    el.className = 'firefly';
    el.textContent = Math.floor(Math.random() * 10);
    el.style.left = (Math.random() * 100) + 'vw';
    el.style.top = (Math.random() * 100) + 'vh';
    el.style.fontSize = (10 + Math.random() * 18) + 'px';
    el.style.setProperty('--life', life + 'ms');
    fireflies.appendChild(el);
    setTimeout(() => el.remove(), life);
  }, 500);
}
