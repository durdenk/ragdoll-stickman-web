const gallery = document.querySelector('.gallery');

if (gallery && typeof gallery.showModal === 'function') {
  const title = gallery.querySelector('#gallery-title');
  const imageContainer = gallery.querySelector('.gallery-image');

  document.querySelectorAll('.arena-shot').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      title.textContent = link.closest('article').querySelector('h3').textContent;
      const image = link.querySelector('img').cloneNode();
      image.loading = 'eager';
      imageContainer.replaceChildren(image);
      gallery.showModal();
    });
  });

  gallery.addEventListener('click', (event) => {
    if (event.target === gallery) gallery.close();
  });
}
