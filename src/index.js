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
    footer: {
      id: 'v1768434280/stock-portrait3_f2achq.jpg',
      alt: '',
    },
  };

  //v1768434280/stock-portrait3_f2achq.jpg
  //v1769641253/stock-portrait3_f2achq_c_crop_ar_3_4_2_ophdoa.jpg
  const headerImageWidths = [350, 300, 450];
  const headerImageSizes = `
  (max-width: 700px) ${headerImageWidths[0]}px,
  (max-width: 1024px) ${headerImageWidths[1]}px,
${headerImageWidths[2]}px`;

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

  const cloudImageDataArray = Object.entries(CLOUDINARY_IMAGE_DATA);
  // iterate through the CLOUDINARY_IMAGE_DATA array that contains each
  // project name, image id, and alt then populate each img tag
  // & skip the first and last entries (header and footer)
  for (let index = 1; index < cloudImageDataArray.length - 1; index++) {
    populateImgSrcSet({
      imageElement: document.getElementById(cloudImageDataArray[index][0]),
      imageId: cloudImageDataArray[index][1].id,
      imageParams: projectTileCloudinaryParams,
      imageWidths: projectTileCloudinaryWidths,
      sizes: projectTileSizes,
      alt: cloudImageDataArray[index][1].alt,
    });
  }

  populateImgSrcSet({
    imageElement: document.getElementById('footer-portrait'),
    imageId: CLOUDINARY_IMAGE_DATA.footer.id,
    imageWidths: headerImageWidths,
    sizes: headerImageSizes,
    alt: CLOUDINARY_IMAGE_DATA.footer.alt,
  });

  // populate all attributes including srcset and sizes of the given img element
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
