/**
 * Theme management module for BioHub
 * Handles dark/light mode toggle with localStorage persistence
 * and system preference detection.
 */

const STORAGE_KEY = 'biohub-theme';

/**
 * Get the current theme from localStorage or system preference.
 * @returns {'dark'|'light'}
 */
export function getTheme() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;

    // Detect system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
    }
    return 'dark';
}

/**
 * Apply theme to the document.
 * @param {'dark'|'light'} theme
 */
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
}

/**
 * Toggle between dark and light themes.
 * @returns {'dark'|'light'} The new theme after toggle
 */
export function toggleTheme() {
    const current = getTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    return next;
}

/**
 * Initialize the theme system. Should be called once on app startup.
 */
export function initTheme() {
    const theme = getTheme();
    applyTheme(theme);

    // Listen for system preference changes
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            // Only auto-switch if user hasn't manually set preference
            if (!localStorage.getItem(STORAGE_KEY)) {
                applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    }
}
