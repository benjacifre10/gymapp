import { App } from './presentation/App.js';
import { StyleLoader } from './shared/utils/StyleLoader.js';

// Cargar estilos base
StyleLoader.loadStyles();

// Inicializar aplicación
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
