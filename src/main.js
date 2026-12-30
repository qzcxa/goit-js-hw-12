import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api';
import {
  clearGallery,
  createGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions';

let searchQuery = '';
let page = 1;
let totalHits = 0;
const perPage = 15;
const maxHits = 500;

const form = document.querySelector('.form');
const loadMoreBtn = document.querySelector('.btn-load-more');

async function fetchAndRender() {
  showLoader();
  hideLoadMoreButton();

  try {
    const data = await getImagesByQuery(searchQuery, page);
    totalHits = data.totalHits;

    if (data.hits.length === 0) {
      iziToast.show({
        color: 'red',
        position: 'topRight',
        message:
          'Sorry, there are no images matching your search query. Please try again!',
      });
      return;
    }

    createGallery(data.hits);

    if (page > 1) {
      const { height: cardHeight } = document
        .querySelector('.gallery')
        .firstElementChild.getBoundingClientRect();

      window.scrollBy({
        top: cardHeight * 2,
        behavior: 'smooth',
      });
    }

    const limit = Math.min(totalHits, maxHits);
    if (page * perPage < limit) {
      showLoadMoreButton();
    } else {
      iziToast.show({
        color: 'blue',
        position: 'topRight',
        message: "We're sorry, but you've reached the end of search results.",
      });
    }
  } catch (error) {
    if (page > 1) {
      page -= 1;
      showLoadMoreButton();
    }
    iziToast.show({
      color: 'red',
      position: 'topRight',
      message: 'Error! Please try again.',
    });
  } finally {
    hideLoader();
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(form);
  const query = formData.get('search-text').trim();
  if (query === '') {
    return;
  }
  searchQuery = query;
  page = 1;
  clearGallery();
  fetchAndRender();
});

loadMoreBtn.addEventListener('click', () => {
  page += 1;
  fetchAndRender();
});
