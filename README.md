# 🧪 HUSH Labs — Interactive Event Laboratory & Report

> **Laboratorio interactivo de eventos sintéticos de React**  

---

## 📋 Descripción del Proyecto

**HUSH Labs** es una aplicación web de una sola página (SPA) construida en **React 19** + **Vite** que funciona como un **laboratorio interactivo** para demostrar y analizar en tiempo real el manejo de eventos del DOM dentro de la arquitectura de React.

La aplicación tiene dos secciones principales:

| Sección | Descripción |
|---------|-------------|
| **Lab Sandbox** | Formulario de registro interactivo con validación en tiempo real y un área de seguimiento de mouse. Cada interacción genera un log visible en la consola de auditoría. |
| **Scientific Report** | Reporte técnico-científico académico que explica los fundamentos teóricos de los eventos sintéticos, la delegación de listeners y la validación client-side. |

---

## ✨ Eventos Sintéticos Demostrados

| Evento React | Equivalente DOM | Uso en el Prototipo |
|---|---|---|
| `onChange` | `oninput` / `onchange` | Actualización reactiva del estado en cada keystroke |
| `onFocus` | `onfocus` | Muestra texto de ayuda contextual al enfocar un campo |
| `onBlur` | `onblur` | Oculta la ayuda y ejecuta validación al perder foco |
| `onKeyDown` | `onkeydown` | Intercepta la tecla Enter para prevenir envío accidental |
| `onSubmit` | `onsubmit` | Captura el envío del formulario con `e.preventDefault()` |
| `onDoubleClick` | `ondblclick` | Protege el reseteo del formulario exigiendo doble clic |
| `onMouseEnter` | `onmouseenter` | Detecta entrada del cursor al área del sandbox |
| `onMouseMove` | `onmousemove` | Calcula coordenadas relativas del puntero en tiempo real |
| `onMouseLeave` | `onmouseleave` | Detecta salida del cursor y limpia las métricas |

---

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Propósito |
|---|---|---|
| **React** | 19.x | Biblioteca de UI con componentes funcionales y hooks |
| **Vite** | 8.x | Bundler y servidor de desarrollo ultra-rápido |
| **Vanilla CSS** | — | Estilos con CSS custom properties (design tokens) |
| **ESLint** | 10.x | Linting con reglas para React Hooks y Refresh |
| **Google Fonts** | — | Poppins, Mochiy Pop One, JetBrains Mono |

---

## 📁 Estructura del Proyecto

```
hush-lab/
├── public/                     # Archivos estáticos
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/             # Componentes React (cada uno en su carpeta)
│   │   ├── ChromeBlob/         # Elemento decorativo SVG animado
│   │   ├── EventConsole/       # Consola de auditoría de eventos
│   │   ├── Footer/             # Pie de página
│   │   ├── Header/             # Encabezado con navegación y logo
│   │   ├── LabSandbox/         # Formulario + sandbox de mouse + tarjeta éxito
│   │   ├── NotificationArea/   # Toasts flotantes
│   │   └── ScientificReport/   # Reporte técnico académico
│   ├── constants/              # Constantes centralizadas (magic numbers, estados iniciales)
│   │   └── index.js
│   ├── hooks/                  # Custom hooks reutilizables
│   │   ├── useEventLogger.js   # Gestión de la bitácora de eventos
│   │   └── useNotifications.js # Sistema de notificaciones flotantes
│   ├── utils/                  # Funciones utilitarias puras
│   │   ├── helpers.js          # Generación de IDs y timestamps
│   │   └── validation.js      # Validadores del formulario
│   ├── App.css                 # Estilos del layout principal
│   ├── App.jsx                 # Componente raíz
│   ├── index.css               # Design system y estilos globales
│   └── main.jsx                # Punto de entrada de React
├── .gitignore
├── eslint.config.js
├── index.html                  # HTML shell con meta tags y fuentes
├── package.json
├── vite.config.js
└── README.md                   # ← Usted está aquí
```

### Principios de Organización

- **Componentes co-localizados**: Cada componente tiene su `.jsx`, `.css` e `index.js` (barrel export) en su propia carpeta.
- **Custom Hooks**: La lógica de estado compleja se extrae en hooks reutilizables (`useEventLogger`, `useNotifications`).
- **Utilidades puras**: Las funciones de validación y helpers son puras, sin dependencias de React, lo que las hace fácilmente testeables.
- **Constantes centralizadas**: Todos los valores mágicos, estados iniciales y configuraciones viven en `constants/`.

---

## 🚀 Instalación y Ejecución

### Prerrequisitos

- **Node.js** ≥ 18
- **npm** ≥ 9

### Pasos

```bash
# 1. Clonar o descargar el repositorio
cd hush-lab

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en **http://localhost:5173**

### Otros Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con HMR |
| `npm run build` | Genera el bundle de producción en `dist/` |
| `npm run preview` | Sirve el build de producción localmente |
| `npm run lint` | Ejecuta ESLint sobre el código fuente |

---

## 📋 Contexto

| Campo | Valor |
|---|---|
| **Tema** | Eventos Sintéticos de React y Validación Client-Side |
| **Año** | 2026 |

---

## 📚 Referencias (APA 7th Edition)

- Flanagan, D. (2020). *JavaScript: The Definitive Guide* (7th ed.). O'Reilly Media.
- Meta Open Source. (2026). *React Docs - SyntheticEvent Reference*. Meta Platforms, Inc. https://react.dev/reference/react-dom/components/common
- Nielsen, J. (1994). *Usability Engineering*. Morgan Kaufmann.
- W3C. (2025). *UI Events Specification*. World Wide Web Consortium. https://www.w3.org/TR/uievents/

---

## 📄 Licencia

Este proyecto es un trabajo académico de uso educativo. MIT License.
