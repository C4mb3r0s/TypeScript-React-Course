import type { GiphyResponse } from "../data/gihpy.response";

const API_KEY = import.meta.env.VITE_API_KEY;


const createGifInsideDOM = (url: string) => {
  const imgElement = document.createElement('img');
  imgElement.src = url;

  document.body.append(imgElement);
}

const getRandomGifUrl = async (): Promise<string> => {
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`
  );

  const { data }: GiphyResponse = await response.json();

  return data.images.original.url;
}

getRandomGifUrl().then(createGifInsideDOM);

// getRandomGifUrl().then((url) => typeof url === 'string' ?
//   createGifInsideDOM(url) :
//   console.warn('No se obtuvo la url')   /*{
//   if (typeof url === 'string') {
//     createGifInsideDOM(url)
//   } else {
//     console.warn('No se pudo obtener el Gif')
//   }
// }*/)

