import axios from 'axios';
const key = '59398898-e7d11d9f0153739e740f4de9e';

export async function getImagesByQuery(query, page) {
  const response = await axios.get('https://pixabay.com/api/', {
    params: {
      key: key,
      q: query,
      per_page: 15,
      page,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
    },
  });
  return response.data;
}
