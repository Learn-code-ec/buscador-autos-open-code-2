const colorMap = {
  blanco: '#f9fafb',
  negro: '#1f2937',
  rojo: '#ef4444',
  azul: '#3b82f6',
  gris: '#6b7280',
  plateado: '#9ca3af',
  verde: '#22c55e',
  amarillo: '#eab308',
  naranja: '#f97316'
};

const createCarPlaceholder = color => {
  const fillColor = colorMap[color] || colorMap.gris;
  return `
    <svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 40 L20 25 L45 22 L55 22 L80 25 L90 40 L90 48 L10 48 Z" fill="${fillColor}" opacity="0.9"/>
      <path d="M25 25 L30 15 L55 15 L60 25" fill="${fillColor}" opacity="0.7"/>
      <circle cx="28" cy="48" r="8" fill="#1f2937" stroke="#374151" stroke-width="2"/>
      <circle cx="72" cy="48" r="8" fill="#1f2937" stroke="#374151" stroke-width="2"/>
      <circle cx="28" cy="48" r="3" fill="#4b5563"/>
      <circle cx="72" cy="48" r="3" fill="#4b5563"/>
      <rect x="50" y="26" width="15" height="8" rx="1" fill="#1f2937" opacity="0.5"/>
    </svg>
  `;
};

const formatPrice = price => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);

export const renderCars = (cars, onRenderComplete) => {
  const grid = document.getElementById('car-grid');
  if (!grid) return;

  grid.innerHTML = '';

  cars.forEach((car, index) => {
    const card = document.createElement('div');
    card.className = 'car-card';
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
      <div class="car-image">
        <div class="car-placeholder" style="background: linear-gradient(135deg, rgba(99,102,241,0.1), rgba(99,102,241,0.05));">
          ${createCarPlaceholder(car.color)}
        </div>
      </div>
      <div class="car-info">
        <div class="car-brand-model">${car.brand} ${car.model}</div>
        <div class="car-year">${car.year}</div>
        <div class="car-badges">
          <span class="badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
            </svg>
            ${car.doors} puertas
          </span>
          <span class="badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
            </svg>
            ${car.color}
          </span>
          <span class="badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v20M2 12h20"/>
            </svg>
            ${car.gearbox}
          </span>
        </div>
        <div class="car-price">${formatPrice(car.price)}</div>
      </div>
    `;

    grid.appendChild(card);
  });

  if (onRenderComplete) onRenderComplete();
};

export const renderEmpty = () => {
  const grid = document.getElementById('car-grid');
  const emptyState = document.getElementById('empty-state');
  if (grid) grid.innerHTML = '';
  if (emptyState) emptyState.classList.remove('hidden');
};

export const hideEmpty = () => {
  const emptyState = document.getElementById('empty-state');
  if (emptyState) emptyState.classList.add('hidden');
};

export const updateResultCount = (shown, total) => {
  const countEl = document.getElementById('result-count');
  if (!countEl) return;

  const numberEl = countEl.querySelector('.count-number');
  const totalEl = countEl.querySelector('.count-total');

  if (numberEl) numberEl.textContent = shown;
  if (totalEl) totalEl.textContent = total;
};
