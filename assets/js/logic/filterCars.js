const byYear = year => car => year === 'all' || car.year === Number(year);
const byDoors = doors => car => doors === 'all' || car.doors === Number(doors);
const byColor = color => car => color === 'all' || car.color === color;
const byGearbox = gearbox => car => gearbox === 'all' || car.gearbox === gearbox;

const parsePrice = (priceStr) => {
  if (priceStr === 'all' || priceStr === '' || priceStr === undefined || priceStr === null) return null;
  // Remove all non-digit characters except minus sign
  const cleaned = priceStr.replace(/[^\d-]/g, '');
  if (cleaned === '' || cleaned === '-') return null;
  const num = Number(cleaned);
  return isNaN(num) ? null : num;
};

const byMinPrice = minPrice => car => {
  const num = parsePrice(minPrice);
  if (num === null) return true; // No filter
  return car.price >= num;
};

const byMaxPrice = maxPrice => car => {
  const num = parsePrice(maxPrice);
  if (num === null) return true; // No filter
  return car.price <= num;
};

const allPass = (...predicates) => car => predicates.every(predicate => predicate(car));

export const filterCars = (cars, filters) =>
  cars.filter(allPass(
    byYear(filters.year),
    byDoors(filters.doors),
    byColor(filters.color),
    byGearbox(filters.gearbox),
    byMinPrice(filters.minPrice),
    byMaxPrice(filters.maxPrice)
  ));

export const getFilters = () => ({
  year: document.getElementById('filter-year')?.value || 'all',
  doors: document.getElementById('filter-doors')?.value || 'all',
  color: document.getElementById('filter-color')?.value || 'all',
  gearbox: document.getElementById('filter-gearbox')?.value || 'all',
  minPrice: document.getElementById('filter-min-price')?.value || '',
  maxPrice: document.getElementById('filter-max-price')?.value || ''
});

export const saveFilters = filters => {
  try {
    localStorage.setItem('carfinder_filters', JSON.stringify(filters));
  } catch (e) {}
};

export const loadFilters = () => {
  try {
    const saved = localStorage.getItem('carfinder_filters');
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    return null;
  }
};
