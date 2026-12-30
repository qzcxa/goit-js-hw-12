import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({ selector: '.gallery-link', loop: true });
const loadMoreBtn = document.querySelector('.btn-load-more');

function buildMarkup(images) {
  return images
    .map(
      image => `<li class="gallery-item">
  <a href="${image.largeImageURL}" class="gallery-link" data-description="${image.tags}">
    <img src="${image.webformatURL}" alt="${image.tags}" />
  </a>
  <ul class="info">
    <li>Likes ${image.likes}</li>
    <li>Views ${image.views}</li>
    <li>Comments ${image.comments}</li>
    <li>Downloads ${image.downloads}</li>
  </ul>
</li>`
    )
    .join('');
}




function clearGallery() {
  gallery.innerHTML = '';
}

function showLoader() {
  loader.classList.add('is-open');
}

function hideLoader() {
  loader.classList.remove('is-open');
}

function showLoadMoreButton() {
  loadMoreBtn.classList.remove('is-hidden');
}
function hideLoadMoreButton() {
  loadMoreBtn.classList.add('is-hidden');
}
function createGallery(images) {
  gallery.insertAdjacentHTML('beforeend', buildMarkup(images));
  lightbox.reload();
}

export {
  createGallery,
  buildMarkup,
  clearGallery,
  showLoader,
  hideLoader,
  hideLoadMoreButton,
  showLoadMoreButton,
};
