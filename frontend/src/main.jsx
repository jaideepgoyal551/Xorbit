import { useState, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SplashScreen from './components/SplashScreen'

const CHUNK_RELOAD_KEY = 'xorbit_chunk_reload_at';
const CHUNK_RELOAD_COOLDOWN = 30_000;

window.addEventListener('vite:preloadError', event => {
  event.preventDefault();

  const lastReload = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) || 0);
  if (Date.now() - lastReload < CHUNK_RELOAD_COOLDOWN) return;

  sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
  window.location.reload();
});

const initTheme = () => {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  const root = document.documentElement;
  if (savedTheme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
};

initTheme();

function Root() {
  const [ready, setReady] = useState(false);

  if (!ready) {
    return <SplashScreen onComplete={() => setReady(true)} />;
  }

  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
}

createRoot(document.getElementById('root')).render(<Root />)
