import './assets/css/index.css';
import StockPortrait from './assets/images/stock-portrait2.jpg';

(() => {
  const baseUrl = 'https://res.cloudinary.com/do89l9smc/image/upload/';

  const headerPortraitImageUrl = `${baseUrl}v1768433791/stock-portrait_e5tb3x.jpg`;

  const footerPortraitImageUrl = `${baseUrl}v1768434280/stock-portrait3_f2achq.jpg`;

  const headerImage = document.getElementById('header-portrait');
  headerImage.setAttribute('src', portraitImageUrl);

  headerImage.setAttribute('srcset', '');
})();
