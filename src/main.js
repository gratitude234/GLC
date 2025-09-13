// src/main.js
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './assets/main.css';

// ---------- Lightweight on-screen error banners (helpful on phone) ----------
if (import.meta.env.DEV) {
  // Show top-of-screen banners for runtime errors
  window.addEventListener('error', (e) => {
    // Log full error to console (visible in vConsole)
    console.error('Global error:', e.error || e.message);
    const d = document.createElement('div');
    d.style.cssText =
      'position:fixed;top:0;left:0;right:0;background:#fee;color:#b00;' +
      'padding:8px;z-index:9999;font:12px/1.4 system-ui;';
    d.textContent = 'Error: ' + (e.error?.message || e.message);
    document.body.appendChild(d);
  });

  window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise:', e.reason);
    const d = document.createElement('div');
    d.style.cssText =
      'position:fixed;top:32px;left:0;right:0;background:#fee;color:#b00;' +
      'padding:8px;z-index:9999;font:12px/1.4 system-ui;';
    d.textContent = 'Promise error: ' + (e.reason?.message || String(e.reason));
    document.body.appendChild(d);
  });
}

// ---------- vConsole (mobile debugging) ----------
if (import.meta.env.DEV) {
  // Lazy import so production bundle stays clean
  import('vconsole').then(({ default: VConsole }) => {
    // eslint-disable-next-line no-new
    new VConsole();
    console.log('vConsole enabled — tap the floating panel to view logs');
  }).catch((err) => {
    console.warn('vConsole failed to load:', err);
  });
}

// ---------- Bootstrap Vue app ----------
const app = createApp(App);
app.use(router);
app.mount('#app');