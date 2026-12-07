for (const carousel of document.querySelectorAll('.carousel')) {
  const track = carousel.querySelector('.slides');
  const lastIndex = track.childElementCount - 1;
  const controls = carousel.querySelector('.slide-arrows');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const currentIndex = () => Math.round(track.scrollLeft / track.clientWidth);
  const show = (index) => {
    const wrappedIndex = (index + lastIndex + 1) % (lastIndex + 1);
    track.scrollTo({
      left: wrappedIndex * track.clientWidth,
      behavior: reducedMotion.matches || wrappedIndex !== index ? 'instant' : 'smooth',
    });
  };

  controls.querySelector('.slide-prev').addEventListener('click', () => show(currentIndex() - 1));
  controls.querySelector('.slide-next').addEventListener('click', () => show(currentIndex() + 1));
  track.addEventListener('keydown', (event) => {
    const index = currentIndex();
    const destination = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: lastIndex,
    }[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    show(destination);
  });
  controls.hidden = false;
}

const mapLink = document.querySelector('#map-open');
const mapDialog = document.querySelector('#map-dialog');
if (typeof mapDialog.showModal === 'function') {
  mapLink.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    mapDialog.showModal();
  });
  mapDialog.addEventListener('click', (event) => {
    if (event.target === mapDialog) mapDialog.close();
  });
}
