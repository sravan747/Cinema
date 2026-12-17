import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if ('serviceWorker' in navigator) {
  registerSW({
    immediate: true,
    onOfflineReady() {
      window.dispatchEvent(new CustomEvent('sraonex:offline-ready'));
    },
    onRegisteredSW(_swUrl, registration) {
      if (registration) {
        registration.update().catch(() => {});
      }
    },
  });
}

// Warm up HttpOnly signed session cookie cleanly on boot
if (typeof window !== 'undefined' && navigator.onLine) {
  fetch('/api/session', { method: 'GET', credentials: 'same-origin' }).catch(() => {});
}

// Production-only asset & context-menu deterrent outside editable fields
if (import.meta.env.PROD && typeof document !== 'undefined') {
  document.addEventListener('contextmenu', (e) => {
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable)
    ) {
      return;
    }
    e.preventDefault();
  });
}

createRoot(document.getElementById('root')!).render(<App />);
