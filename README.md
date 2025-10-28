# Privalia Quote Form - Technical Challenge

Este proyecto es una réplica de un formulario de cotización para Privalia, desarrollado como parte de un reto técnico. El objetivo es crear una interfaz responsive que sea idéntica visualmente tanto en desktop como en mobile.

## 🚀 Tecnologías Utilizadas

- **Angular 16** - Framework principal
- **Bootstrap 5.3** - Framework CSS para diseño responsive
- **TypeScript** - Lenguaje de programación
- **SCSS** - Preprocesador CSS
- **GitHub Pages** - Hosting y deployment

## 📋 Características

- ✅ Diseño responsive (Mobile & Desktop)
- ✅ Formulario con validación
- ✅ Estilos idénticos a las vistas proporcionadas
- ✅ Bootstrap integrado
- ✅ Deployment automático en GitHub Pages

## 🛠️ Instalación y Desarrollo

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm (viene con Node.js)

### Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/Claudi4/aeonlinesolutions_challenge.git
cd aeonlinesolutions_challenge
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar el servidor de desarrollo:
```bash
npm start
```

4. Abrir el navegador en `http://localhost:4200/`

## 🏗️ Build

Para crear una versión de producción:

```bash
npm run build:prod
```

Los archivos compilados estarán en la carpeta `dist/`.

## 🌐 Deployment en GitHub Pages

El proyecto está configurado para deployment automático usando GitHub Actions. Cada push a la rama `main` disparará el workflow de deployment.

### Configuración Manual (si es necesario)

1. En tu repositorio de GitHub, ve a **Settings > Pages**
2. En **Source**, selecciona "GitHub Actions"
3. El workflow `.github/workflows/deploy.yml` se encargará del deployment automático

### URL del Proyecto

Una vez deployado, el proyecto estará disponible en:
```
https://claudi4.github.io/aeonlinesolutions_challenge/
```

## 📱 Vistas Implementadas

El proyecto replica fielmente las siguientes vistas:

- **Desktop**: Formulario centrado con diseño espacioso
- **Mobile**: Formulario adaptado a pantallas pequeñas

### Componentes del Formulario

- First Name (Nombre)
- Last Name (Apellido)
- Date of Birth (Fecha de nacimiento)
- Mobile Phone Number (Número de teléfono)
- Email Address (Correo electrónico)
- Home Ownership (¿Propio o alquiler?)

## 📁 Estructura del Proyecto

```
aeonlinesolutions_challenge/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── src/
│   ├── app/
│   │   ├── app.component.html   # Template del formulario
│   │   ├── app.component.scss   # Estilos del componente
│   │   ├── app.component.ts     # Lógica del componente
│   │   └── app.module.ts        # Módulo principal
│   ├── assets/                  # Recursos estáticos
│   ├── styles.scss              # Estilos globales
│   └── index.html               # HTML principal
├── angular.json                 # Configuración de Angular
├── package.json                 # Dependencias y scripts
└── README.md                    # Este archivo
```

## 🎨 Estilos y Diseño

El proyecto utiliza:
- **Bootstrap 5.3** para el grid system y componentes base
- **SCSS** para estilos personalizados
- **Google Fonts (Roboto)** para tipografía
- Diseño responsive con breakpoints de Bootstrap

## 📝 Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Build de desarrollo
- `npm run build:prod` - Build de producción con base-href configurado
- `npm test` - Ejecuta las pruebas unitarias
- `npm run watch` - Build en modo watch

## 👤 Autor

- GitHub: [@Claudi4](https://github.com/Claudi4)

## 📄 Licencia

Este proyecto fue creado como parte de un reto técnico.
