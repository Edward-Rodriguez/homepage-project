import './assets/css/index.css';

(() => {
  const baseUrl = 'https://res.cloudinary.com/do89l9smc/image/upload';

  const headerPortraitImageUrl = `v1768512390/stock-portrait3_xxvsnm.jpg`;

  const footerPortraitImageUrl = `v1768434280/stock-portrait3_f2achq.jpg`;

  const headerImage = document.getElementById('header-portrait');
  const imageParams = 'f_auto,q_auto';

  const widths = {
    w1: 350,
    w2: 400,
    w3: 450,
    w4: 500,
  };
  headerImage.src = `${baseUrl}/${imageParams},w_${widths.w2}/${headerPortraitImageUrl} ${widths.w2}w,`;

  headerImage.srcset = `
  ${baseUrl}/${imageParams},w_${widths.w1}/${headerPortraitImageUrl} ${widths.w1}w,
  ${baseUrl}/${imageParams},w_${widths.w2}/${headerPortraitImageUrl} ${widths.w2}w,
  ${baseUrl}/${imageParams},w_${widths.w3}/${headerPortraitImageUrl} ${widths.w3}w,
  ${baseUrl}/${imageParams},w_${widths.w4}/${headerPortraitImageUrl} ${widths.w4}w
  `;

  headerImage.sizes = `
  (max-width: 500px) ${widths.w1}px,
   (max-width: 800px) ${widths.w2}px,
   (max-width: 1024px) ${widths.w3}px,
   ${widths.w4}px`;

  headerImage.alt = 'Man sitting on desk with laptop';
})();

// https://res.cloudinary.com/do89l9smc/image/upload/v1768512390/stock-portrait3_xxvsnm.jpg
