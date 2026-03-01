import { cars } from './data/cars.js';
import { renderCars, renderEmpty, updateResultCount } from './ui/render.js';
import { initDarkMode } from './ui/darkMode.js';
import { initFilterEvents } from './events/filters.js';

const init = () => {
  initDarkMode();
  initFilterEvents(cars, renderCars, renderEmpty);
  updateResultCount(cars.length, cars.length);
};

document.addEventListener('DOMContentLoaded', init);
