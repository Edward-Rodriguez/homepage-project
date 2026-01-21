import './assets/css/index.css';

(() => {
  const baseUrl = 'https://res.cloudinary.com/do89l9smc/image/upload';
  const headerPortraitImageUrl = `v1768512390/stock-portrait3_xxvsnm.jpg`;
  // const footerPortraitImageUrl = `v1768434280/stock-portrait3_f2achq.jpg`;
  const headerImage = document.getElementById('header-portrait');
  const headerImageWidths = [350, 400, 450, 500];
  const headerImageSizes = `
  (max-width: 500px) ${headerImageWidths[0]}px,
  (max-width: 800px) ${headerImageWidths[1]}px,
  (max-width: 1024px) ${headerImageWidths[2]}px,
${headerImageWidths[3]}px`;

  populateImgSrcSet({
    imageElement: headerImage,
    imageId: headerPortraitImageUrl,
    imageWidths: headerImageWidths,
    sizes: headerImageSizes,
    alt: 'Man sitting on desk with laptop',
  });

  populateImgSrcSet({
    imageElement: document.getElementById('battleship'),
    imageId: 'v1768944826/battleship-sc_vfl5tn.png',
    imageParams: 'c_fill,g_auto,f_auto,q_auto',
    imageWidths: [350, 700],
    sizes: `(max-width: 500px) 350px, 840px`,
    alt: 'battleship gameboard',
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

// https://res.cloudinary.com/do89l9smc/image/upload/v1768944826/battleship-sc_vfl5tn.png
