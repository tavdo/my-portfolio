/**
 * Theme Toggle - Dark/Light Mode Switcher
 * Persists preference to localStorage
 */

(function() {
  const STORAGE_KEY = 'portfolio-theme';
  const DARK = 'dark';
  const LIGHT = 'light';
  
  function getStoredTheme() {
    return localStorage.getItem(STORAGE_KEY);
  }
  
  function setStoredTheme(theme) {
    localStorage.setItem(STORAGE_KEY, theme);
  }
  
  function getPreferredTheme() {
    const storedTheme = getStoredTheme();
    if (storedTheme) {
      return storedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: light)').matches ? LIGHT : DARK;
  }
  
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    setStoredTheme(theme);
  }
  
  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === DARK ? LIGHT : DARK;
    setTheme(newTheme);
  }
  
  // Set initial theme
  setTheme(getPreferredTheme());
  
  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
    if (!getStoredTheme()) {
      setTheme(e.matches ? LIGHT : DARK);
    }
  });
  
  // Initialize toggle button when DOM is ready
  document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', toggleTheme);
    }
  });
})();
