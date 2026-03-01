const brands = ['Toyota', 'Honda', 'Mazda', 'Ford', 'Volkswagen', 'Chevrolet', 'Hyundai', 'Nissan', 'BMW', 'Kia', 'Audi', 'Mercedes', 'Subaru', 'Lexus', 'Porsche'];
const models = {
  Toyota: ['Corolla', 'Camry', 'RAV4', 'Hilux', 'Prius', 'Tacoma', '4Runner', 'Yaris'],
  Honda: ['Civic', 'Accord', 'CR-V', 'Pilot', 'HR-V', 'Odyssey', 'Insight'],
  Mazda: ['MX-5', 'CX-5', 'CX-9', 'Mazda3', 'Mazda6', 'CX-30', 'CX-50'],
  Ford: ['Mustang', 'Explorer', 'Bronco', 'F-150', 'Ranger', 'Edge', 'Escape'],
  Volkswagen: ['Golf', 'Polo', 'T-Roc', 'Tiguan', 'Passat', 'Arteon', 'ID.4'],
  Chevrolet: ['Camaro', 'Equinox', 'Tahoe', 'Silverado', 'Traverse', 'Malibu', 'Blazer'],
  Hyundai: ['Tucson', 'Santa Fe', 'Elantra', 'Sonata', 'Kona', 'Palisade', 'Ioniq'],
  Nissan: ['Altima', 'Rogue', 'Z', 'Frontier', 'Pathfinder', 'Leaf', 'Murano'],
  BMW: ['320i', '330i', 'X3', 'X5', 'X7', 'M3', 'M5', 'i4'],
  Kia: ['Sportage', 'Forte', 'Telluride', 'Seltos', 'Sorento', 'K5', 'EV6'],
  Audi: ['A3', 'A4', 'Q3', 'Q5', 'Q7', 'e-tron', 'TT'],
  Mercedes: ['C-Class', 'E-Class', 'GLC', 'GLE', 'S-Class', 'A-Class'],
  Subaru: ['Outback', 'Forester', 'Crosstrek', 'Impreza', 'WRX', 'Legacy'],
  Lexus: ['ES', 'RX', 'NX', 'IS', 'UX', 'GX', 'LX'],
  Porsche: ['911', 'Cayenne', 'Macan', 'Taycan', 'Panamera']
};
const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
const doors = [2, 3, 4, 5];
const colors = ['blanco', 'negro', 'rojo', 'azul', 'gris', 'plateado', 'verde', 'amarillo', 'naranja'];
const gearboxes = ['manual', 'automática', 'CVT', 'doble embrague'];
const priceRanges = {
  economy: [15000, 22000],
  mid: [22000, 32000],
  premium: [32000, 45000],
  luxury: [45000, 80000]
};

const getRandomItem = arr => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateCars = () => {
  const cars = [];
  let id = 1;
  
  for (let i = 0; i < 110; i++) {
    const brand = getRandomItem(brands);
    const model = getRandomItem(models[brand]);
    const year = getRandomItem(years);
    const door = getRandomItem(doors);
    const color = getRandomItem(colors);
    const gearbox = getRandomItem(gearboxes);
    
    let priceRange;
    if (['BMW', 'Mercedes', 'Audi', 'Lexus', 'Porsche'].includes(brand)) {
      priceRange = priceRanges.luxury;
    } else if (['Toyota', 'Honda', 'Mazda', 'Ford', 'Volkswagen', 'Hyundai', 'Nissan', 'Kia', 'Chevrolet', 'Subaru'].includes(brand)) {
      priceRange = priceRanges.mid;
    } else {
      priceRange = priceRanges.economy;
    }
    
    const basePrice = getRandomInt(priceRange[0], priceRange[1]);
    const price = Math.round(basePrice / 100) * 100;
    
    cars.push({
      id: id++,
      brand,
      model,
      year,
      doors: door,
      color,
      gearbox,
      price
    });
  }
  
  return cars;
};

export const cars = generateCars();
