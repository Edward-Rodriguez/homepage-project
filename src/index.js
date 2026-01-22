import './assets/css/index.css';

(() => {
  const baseUrl = 'https://res.cloudinary.com/do89l9smc/image/upload';
  const headerImage = document.getElementById('header-portrait');
  const headerImageWidths = [350, 400, 450, 500];
  const headerImageSizes = `
  (max-width: 500px) ${headerImageWidths[0]}px,
  (max-width: 800px) ${headerImageWidths[1]}px,
  (max-width: 1024px) ${headerImageWidths[2]}px,
${headerImageWidths[3]}px`;

  const imageData = {
    header: {
      id: 'v1768512390/stock-portrait3_xxvsnm.jpg',
      alt: 'Man sitting on desk with laptop',
    },
    battleship: {
      id: 'v1768944826/battleship-sc_vfl5tn.png',
      alt: 'battleship gameboard',
    },
    todoapp: {
      id: 'v1769037936/todoapp_kkl3r2.png',
      alt: 'todo app screenshot',
    },
    weatherapp: {
      id: 'v1769039988/weatherapp_ep1xzd.png',
      alt: 'weather app screenshot',
    },
    footer: { id: 'v1768434280/stock-portrait3_f2achq.jpg', alt: '' },
  };

  populateImgSrcSet({
    imageElement: headerImage,
    imageId: imageData.header.id,
    imageWidths: headerImageWidths,
    sizes: headerImageSizes,
    alt: imageData.header.alt,
  });

  const projectTileWidths = [350, 700];
  const projectTileParams = 'c_fill,g_auto,f_auto,q_auto';
  const projectTileSizes = `(max-width: 500px) 350px, 840px`;

  populateImgSrcSet({
    imageElement: document.getElementById('weatherapp'),
    imageId: imageData.weatherapp.id,
    imageParams: projectTileParams,
    imageWidths: projectTileWidths,
    sizes: projectTileSizes,
    alt: imageData.weatherapp.alt,
  });

  populateImgSrcSet({
    imageElement: document.getElementById('battleship'),
    imageId: imageData.battleship.id,
    imageParams: projectTileParams,
    imageWidths: projectTileWidths,
    sizes: projectTileSizes,
    alt: imageData.battleship.alt,
  });

  populateImgSrcSet({
    imageElement: document.getElementById('todoapp'),
    imageId: imageData.todoapp.id,
    imageParams: projectTileParams,
    imageWidths: [350, 700],
    sizes: projectTileSizes,
    alt: imageData.todoapp.alt,
  });

  // populate all attributes of the given img element
  function populateImgSrcSet({
    imageElement,
    imageId,
    imageParams = 'f_auto,q_auto',
    imageWidths,
    sizes,
    alt,
  }) {
    const { clientWidth, clientHeight } = imageElement.parentElement;
    console.log(clientWidth, clientHeight);
    console.log(imageElement.parentElement);

    console.log(imageElement);

    imageElement.src = `${baseUrl}/${imageParams},w_${imageWidths[0]}/${imageId} ${imageWidths[0]}w,`;
    imageWidths.forEach((width) => {
      imageElement.srcset += `${baseUrl}/${imageParams},w_${width}/${imageId} ${width}w,`;
    });
    imageElement.sizes = sizes;
    imageElement.alt = alt;
  }
})();

// https://res.cloudinary.com/do89l9smc/image/upload/
