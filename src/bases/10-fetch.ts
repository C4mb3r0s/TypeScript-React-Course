import type { GiphyResponse } from "../data/gihpy.response";

const API_KEY = 'sTe7G7mc3bSiQIm7pmUNBKgJXsqzR3MX';

const myRequest = fetch(
  `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`
);

myRequest
  .then((response) => response.json())
  .then(({ data }: GiphyResponse) => {
    const imageUrl = data.images.original.url;

    if (typeof imageUrl === 'string') {
      createImageInsideDOM(imageUrl);
    }
  })
  .catch(err => {
    console.log(err)
  })

const createImageInsideDOM = (url: string) => {
  const imgElement = document.createElement('img');
  imgElement.src = url;
  document.body.append(imgElement);
}
