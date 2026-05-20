import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');

if (app) {
  app.innerHTML = `
    <main class="app-shell">
      <h1>Attrici e Attori</h1>
      <p>Progetto Vite + TypeScript pronto per la prossima milestone.</p>
    </main>
  `;
}
