import './assets/css/index.css';

(() => {
  const CLOUDINARY_BASE_URL =
    'https://res.cloudinary.com/do89l9smc/image/upload';

  const CLOUDINARY_IMAGE_DATA = {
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
    dashboard: {
      id: 'v1769109496/dashboard_cv5htq.png',
      alt: 'pickleball forum dashboard',
    },
    restaurant: {
      id: 'v1769110225/restaurant_xgjla5.png',
      alt: 'homepage of Ice Cream Bliss Ice cream shop with top side view of 5 ice cream in cups',
    },
    tictactoe: {
      id: 'v1769040708/tictactoe_nkjv43.png',
      alt: 'tic tac toe board',
    },
    footer: { id: 'v1768434280/stock-portrait3_f2achq.jpg', alt: '' },
  };

  const headerImageWidths = [350, 400, 450, 500];
  const headerImageSizes = `
  (max-width: 500px) ${headerImageWidths[0]}px,
  (max-width: 800px) ${headerImageWidths[1]}px,
  (max-width: 1024px) ${headerImageWidths[2]}px,
${headerImageWidths[3]}px`;

  populateImgSrcSet({
    imageElement: document.getElementById('header-portrait'),
    imageId: CLOUDINARY_IMAGE_DATA.header.id,
    imageWidths: headerImageWidths,
    sizes: headerImageSizes,
    alt: CLOUDINARY_IMAGE_DATA.header.alt,
  });

  const projectTileCloudinaryWidths = [350, 700];
  const projectTileCloudinaryParams = 'c_fill,g_auto,f_auto,q_auto';
  const projectTileSizes = `(max-width: 500px) 350px, 840px`;

  populateImgSrcSet({
    imageElement: document.getElementById('weatherapp'),
    imageId: CLOUDINARY_IMAGE_DATA.weatherapp.id,
    imageParams: projectTileCloudinaryParams,
    imageWidths: projectTileCloudinaryWidths,
    sizes: projectTileSizes,
    alt: CLOUDINARY_IMAGE_DATA.weatherapp.alt,
  });

  populateImgSrcSet({
    imageElement: document.getElementById('battleship'),
    imageId: CLOUDINARY_IMAGE_DATA.battleship.id,
    imageParams: projectTileCloudinaryParams,
    imageWidths: projectTileCloudinaryWidths,
    sizes: projectTileSizes,
    alt: CLOUDINARY_IMAGE_DATA.battleship.alt,
  });

  populateImgSrcSet({
    imageElement: document.getElementById('todoapp'),
    imageId: CLOUDINARY_IMAGE_DATA.todoapp.id,
    imageParams: projectTileCloudinaryParams,
    imageWidths: projectTileCloudinaryWidths,
    sizes: projectTileSizes,
    alt: CLOUDINARY_IMAGE_DATA.todoapp.alt,
  });

  populateImgSrcSet({
    imageElement: document.getElementById('dashboard'),
    imageId: CLOUDINARY_IMAGE_DATA.dashboard.id,
    imageParams: projectTileCloudinaryParams,
    imageWidths: projectTileCloudinaryWidths,
    sizes: projectTileSizes,
    alt: CLOUDINARY_IMAGE_DATA.dashboard.alt,
  });

  populateImgSrcSet({
    imageElement: document.getElementById('restaurant'),
    imageId: CLOUDINARY_IMAGE_DATA.restaurant.id,
    imageParams: projectTileCloudinaryParams,
    imageWidths: projectTileCloudinaryWidths,
    sizes: projectTileSizes,
    alt: CLOUDINARY_IMAGE_DATA.restaurant.alt,
  });

  populateImgSrcSet({
    imageElement: document.getElementById('tictactoe'),
    imageId: CLOUDINARY_IMAGE_DATA.tictactoe.id,
    imageParams: projectTileCloudinaryParams,
    imageWidths: projectTileCloudinaryWidths,
    sizes: projectTileSizes,
    alt: CLOUDINARY_IMAGE_DATA.tictactoe.alt,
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
    imageElement.src = `${CLOUDINARY_BASE_URL}/${imageParams},w_${imageWidths[0]}/${imageId} ${imageWidths[0]}w,`;
    imageWidths.forEach((width) => {
      imageElement.srcset += `${CLOUDINARY_BASE_URL}/${imageParams},w_${width}/${imageId} ${width}w,`;
    });
    imageElement.sizes = sizes;
    imageElement.alt = alt;
  }
})();
