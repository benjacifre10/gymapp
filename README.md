# 💪 GymApp - Planificador de Entrenamientos

Una Progressive Web App (PWA) para planificar entrenamientos con temporizadores integrados.

## 🚀 Características

### 📋 Gestión de Entrenamientos
- **Planes por día de la semana** - Organiza tus entrenamientos semanales
- **Ejercicios individuales** - Agrega ejercicios con repeticiones, rondas y peso
- **SuperSeries** - Crea circuitos de ejercicios con rondas compartidas
- **Drag & Drop** - Reordena ejercicios y superseries fácilmente
- **Persistencia local** - Todos los datos se guardan en localStorage

### ⏱️ Temporizadores
- **Temporizador Tabata** - 8 minutos (20s trabajo / 10s descanso)
  - Sonido simple: trabajo → descanso
  - Sonido doble: descanso → trabajo
- **Countdown Timer** - Temporizador personalizable
- **Funcionamiento en segundo plano** - Los temporizadores continúan aunque cambies de vista

### 📱 PWA Features
- **Instalable** - Funciona como app nativa
- **Offline** - Funciona sin conexión a internet
- **Responsive** - Optimizada para móviles y desktop

## 🛠️ Tecnologías

- **Vanilla JavaScript** - ES6+ Modules
- **CSS3** - Flexbox, Grid, Responsive Design
- **Web Audio API** - Sonidos de temporizadores
- **Service Worker** - Funcionalidad offline
- **LocalStorage** - Persistencia de datos

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/gymapp.git
cd gymapp
```

2. Sirve la aplicación con un servidor HTTP:
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server

# Con PHP
php -S localhost:8000
```

3. Abre `http://localhost:8000` en tu navegador

## 🏗️ Estructura del Proyecto

```
gymapp/
├── index.html              # Punto de entrada
├── manifest.json           # Configuración PWA
├── sw.js                   # Service Worker
├── assets/
│   └── icons/              # Iconos de la PWA
└── src/
    ├── main.js             # Inicialización
    ├── core/               # Lógica de negocio
    │   ├── application/    # Servicios
    │   ├── domain/         # Entidades
    │   └── infrastructure/ # Repositorios
    ├── presentation/       # UI Components
    │   ├── components/     # Componentes reutilizables
    │   └── views/          # Vistas principales
    └── shared/             # Utilidades compartidas
        ├── services/       # Servicios globales
        └── utils/          # Utilidades
```

## 🎯 Uso

### Crear un Plan de Entrenamiento
1. Ve a **Gestionar Planes**
2. Haz clic en el icono de ejercicios para agregar ejercicios individuales
3. Haz clic en el icono de estrella para crear superseries
4. Arrastra y suelta para reordenar
5. Guarda los cambios

### Usar Temporizadores
1. Ve a **Reloj**
2. **Tabata**: Haz clic en ▶ para iniciar 8 minutos de entrenamiento
3. **Countdown**: Configura el tiempo con ⚙ y luego inicia con ▶

## 🌐 Deploy en GitHub Pages

1. Sube el código a GitHub
2. Ve a Settings → Pages
3. Selecciona "Deploy from a branch" → main
4. Tu app estará disponible en `https://tu-usuario.github.io/gymapp`

## 📱 Instalación como PWA

1. Abre la app en Chrome/Safari
2. Busca el botón "Instalar" o "Agregar a pantalla de inicio"
3. La app se instalará como una aplicación nativa

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🏃‍♂️ Demo

[Ver Demo en Vivo](https://tu-usuario.github.io/gymapp)
