import { getFilterYear, getFilterDoors, getFilterColor, getFilterGearbox, getFilterMinPrice, getFilterMaxPrice, getResetBtn, getThemeToggle, getBackToTopBtn } from '../selectors.js';
import { filterCars, getFilters, saveFilters, loadFilters } from '../logic/filterCars.js';
import { renderCars, renderEmpty, hideEmpty, updateResultCount } from '../ui/render.js';
import { handleThemeToggle } from '../ui/darkMode.js';

let currentCars = [];
let renderFunction = null;
let renderEmptyFunction = null;

const applyFilters = () => {
  const filters = getFilters();
  saveFilters(filters);
  
  const filtered = filterCars(currentCars, filters);
  
  if (filtered.length === 0) {
    renderEmptyFunction();
    updateResultCount(0, currentCars.length);
  } else {
    hideEmpty();
    renderFunction(filtered, () => updateResultCount(filtered.length, currentCars.length));
  }
};

const resetFilters = () => {
  const yearEl = getFilterYear();
  const doorsEl = getFilterDoors();
  const colorEl = getFilterColor();
  const gearboxEl = getFilterGearbox();
  const minPriceEl = getFilterMinPrice();
  const maxPriceEl = getFilterMaxPrice();

  if (yearEl) yearEl.value = 'all';
  if (doorsEl) doorsEl.value = 'all';
  if (colorEl) colorEl.value = 'all';
  if (gearboxEl) gearboxEl.value = 'all';
  if (minPriceEl) minPriceEl.value = '';
  if (maxPriceEl) maxPriceEl.value = '';

  const btn = getResetBtn();
  if (btn) {
    btn.classList.add('spinning');
    setTimeout(() => btn.classList.remove('spinning'), 500);
  }

  applyFilters();
};

const restoreFilters = () => {
  const saved = loadFilters();
  if (!saved) return;

  const yearEl = getFilterYear();
  const doorsEl = getFilterDoors();
  const colorEl = getFilterColor();
  const gearboxEl = getFilterGearbox();
  const minPriceEl = getFilterMinPrice();
  const maxPriceEl = getFilterMaxPrice();

  if (yearEl && saved.year) yearEl.value = saved.year;
  if (doorsEl && saved.doors) doorsEl.value = saved.doors;
  if (colorEl && saved.color) colorEl.value = saved.color;
  if (gearboxEl && saved.gearbox) gearboxEl.value = saved.gearbox;
  if (minPriceEl && saved.minPrice) minPriceEl.value = saved.minPrice === 'all' ? '' : saved.minPrice;
  if (maxPriceEl && saved.maxPrice) maxPriceEl.value = saved.maxPrice === 'all' ? '' : saved.maxPrice;
};

const validateFilters = () => {
  const filters = getFilters();
  const filtered = filterCars(currentCars, filters);
  
  if (filtered.length === 0) {
    const yearEl = getFilterYear();
    const doorsEl = getFilterDoors();
    const colorEl = getFilterColor();
    const gearboxEl = getFilterGearbox();
    const minPriceEl = getFilterMinPrice();
    const maxPriceEl = getFilterMaxPrice();

    if (yearEl) yearEl.value = 'all';
    if (doorsEl) doorsEl.value = 'all';
    if (colorEl) colorEl.value = 'all';
    if (gearboxEl) gearboxEl.value = 'all';
    if (minPriceEl) minPriceEl.value = '';
    if (maxPriceEl) maxPriceEl.value = '';
    
    saveFilters({ year: 'all', doors: 'all', color: 'all', gearbox: 'all', minPrice: '', maxPrice: '' });
    return true;
  }
  return false;
};

export const initFilterEvents = (cars, renderFn, renderEmptyFn) => {
  currentCars = cars;
  renderFunction = renderFn;
  renderEmptyFunction = renderEmptyFn;

  const yearEl = getFilterYear();
  const doorsEl = getFilterDoors();
  const colorEl = getFilterColor();
  const gearboxEl = getFilterGearbox();
  const minPriceEl = getFilterMinPrice();
  const maxPriceEl = getFilterMaxPrice();
  const resetBtn = getResetBtn();
  const themeToggle = getThemeToggle();

  if (yearEl) yearEl.addEventListener('change', applyFilters);
  if (doorsEl) doorsEl.addEventListener('change', applyFilters);
  if (colorEl) colorEl.addEventListener('change', applyFilters);
  if (gearboxEl) gearboxEl.addEventListener('change', applyFilters);
  if (minPriceEl) minPriceEl.addEventListener('input', applyFilters);
  if (maxPriceEl) maxPriceEl.addEventListener('input', applyFilters);
  if (resetBtn) resetBtn.addEventListener('click', resetFilters);
  if (themeToggle) themeToggle.addEventListener('click', handleThemeToggle);

  restoreFilters();
  const needsReset = validateFilters();
  applyFilters();
  
  if (needsReset) {
    applyFilters();
  }
  
  initBackToTop();
};

const smoothScrollToTop = () => {
  const scrollDuration = 800;
  const scrollHeight = window.scrollY;
  const startTime = performance.now();
  
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  
  const animateScroll = currentTime => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / scrollDuration, 1);
    const easeProgress = easeOutCubic(progress);
    
    window.scrollTo(0, scrollHeight * (1 - easeProgress));
    
    if (progress < 1) {
      requestAnimationFrame(animateScroll);
    }
  };
  
  requestAnimationFrame(animateScroll);
};

const initBackToTop = () => {
  const backToTopBtn = getBackToTopBtn();
  if (!backToTopBtn) return;
  
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };
  
  window.addEventListener('scroll', toggleVisibility, { passive: true });
  backToTopBtn.addEventListener('click', smoothScrollToTop);
};
