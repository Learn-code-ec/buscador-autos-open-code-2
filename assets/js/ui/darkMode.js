const getStoredTheme = () => {
  try {
    return localStorage.getItem('carfinder_theme') || 'dark';
  } catch {
    return 'dark';
  }
};

const saveTheme = theme => {
  try {
    localStorage.setItem('carfinder_theme', theme);
  } catch {}
};

const applyTheme = theme => {
  document.documentElement.setAttribute('data-theme', theme);
};

const toggleThemeFn = currentTheme => currentTheme === 'dark' ? 'light' : 'dark';

export const initDarkMode = () => {
  const theme = getStoredTheme();
  applyTheme(theme);
};

export const handleThemeToggle = () => {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const newTheme = toggleThemeFn(currentTheme);
  applyTheme(newTheme);
  saveTheme(newTheme);
};

export const getCurrentTheme = () => document.documentElement.getAttribute('data-theme') || 'dark';
