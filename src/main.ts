import './styles/main.css';
import { renderPage } from './sections/renderPage';
import { initInteractions } from './scripts/interactions';

const app = document.getElementById('app');

if (app) {
  app.innerHTML = renderPage();
  initInteractions();
}
