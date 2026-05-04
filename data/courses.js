/**
 * Datos de ejemplo para la plataforma de cursos.
 *
 * Estructura:
 *   Curso → Fases[] → Temas[]
 *   Tema  → { video principal, highlights[], capítulos[] (opcional) }
 */

/** @typedef {{ minuto: number, titulo: string, descripcion: string }} Highlight */
/** @typedef {{ titulo: string, videoId: string, duracion: string, highlights: Highlight[] }} Capitulo */
/** @typedef {{ id: string, nombre: string, emoji: string, videoId: string, descripcion: string, highlights: Highlight[], capitulos?: Capitulo[] }} Tema */
/** @typedef {{ nombre: string, color: string, temas: Tema[] }} Fase */
/** @typedef {{ nombre: string, descripcion: string, fases: Fase[] }} Curso */

/** @type {Curso[]} */
export const cursos = [
  {
    nombre: "Desarrollo Web Full Stack",
    descripcion: "Aprende desarrollo web desde cero hasta producción. Terminal, control de versiones, HTML, CSS, JavaScript y más.",
    fases: [
      {
        nombre: "Fundamentos",
        color: "#6366f1",
        temas: [
          {
            id: "terminal",
            nombre: "Terminal & CLI",
            emoji: "🖥️",
            videoId: "dQw4w9WgXcQ",
            descripcion: "Domina la terminal de comandos: navegación de archivos, permisos, pipes, scripting básico y herramientas esenciales para el desarrollo.",
            highlights: [
              { minuto: 0, titulo: "Introducción a la terminal", descripcion: "Qué es la terminal y por qué usarla" },
              { minuto: 15, titulo: "Navegación de archivos", descripcion: "cd, ls, pwd y rutas absolutas vs relativas" },
              { minuto: 42, titulo: "Crear y mover archivos", descripcion: "mkdir, touch, cp, mv y rm" },
              { minuto: 78, titulo: "Permisos en Linux", descripcion: "chmod, chown y lectura de permisos" },
              { minuto: 120, titulo: "Pipes y redirección", descripcion: "Encadenar comandos con | y redirigir con > y >>" },
              { minuto: 165, titulo: "Variables de entorno", descripcion: "PATH, HOME, export y .bashrc" },
              { minuto: 210, titulo: "Scripts de Bash", descripcion: "Crear y ejecutar scripts .sh básicos" }
            ],
            capitulos: [
              {
                titulo: "Navegación básica",
                videoId: "dQw4w9WgXcQ",
                duracion: "18 min",
                highlights: [
                  { minuto: 0, titulo: "Abrir la terminal", descripcion: "Cómo acceder a la terminal en distintos SO" },
                  { minuto: 5, titulo: "Comandos básicos", descripcion: "ls, cd, pwd" },
                  { minuto: 12, titulo: "Rutas absolutas y relativas", descripcion: "Diferencias y cuándo usar cada una" }
                ]
              },
              {
                titulo: "Gestión de archivos",
                videoId: "dQw4w9WgXcQ",
                duracion: "22 min",
                highlights: [
                  { minuto: 0, titulo: "Crear directorios", descripcion: "mkdir y mkdir -p" },
                  { minuto: 8, titulo: "Copiar y mover", descripcion: "cp y mv con opciones" },
                  { minuto: 16, titulo: "Eliminar archivos", descripcion: "rm, rm -r y precauciones" }
                ]
              }
            ]
          },
          {
            id: "git",
            nombre: "Git & GitHub",
            emoji: "🌿",
            videoId: "3GymExBkKjE",
            descripcion: "Control de versiones con Git: commits, ramas, merge, rebase, resolución de conflictos y flujo de trabajo con GitHub.",
            highlights: [
              { minuto: 0, titulo: "¿Qué es Git?", descripcion: "Introducción al control de versiones" },
              { minuto: 20, titulo: "Instalación y configuración", descripcion: "git config, SSH keys" },
              { minuto: 55, titulo: "Primer repositorio", descripcion: "git init, add, commit" },
              { minuto: 90, titulo: "Ramas (branches)", descripcion: "Crear, cambiar y eliminar ramas" },
              { minuto: 135, titulo: "Merge y conflictos", descripcion: "Fusionar ramas y resolver conflictos" },
              { minuto: 180, titulo: "GitHub: remotes", descripcion: "push, pull, fetch y pull requests" },
              { minuto: 230, titulo: "Git avanzado", descripcion: "rebase, cherry-pick, stash" }
            ],
            capitulos: [
              {
                titulo: "Primeros pasos con Git",
                videoId: "3GymExBkKjE",
                duracion: "25 min",
                highlights: [
                  { minuto: 0, titulo: "Instalación", descripcion: "Instalar Git en Windows, Mac y Linux" },
                  { minuto: 10, titulo: "Configuración inicial", descripcion: "Nombre, email y editor" },
                  { minuto: 18, titulo: "Primer commit", descripcion: "El ciclo add → commit" }
                ]
              }
            ]
          },
          {
            id: "vscode",
            nombre: "VS Code",
            emoji: "📝",
            videoId: "KYvelopkGoc",
            descripcion: "Configuración profesional de Visual Studio Code: extensiones esenciales, atajos de teclado, snippets y personalización.",
            highlights: [
              { minuto: 0, titulo: "Instalación y primer vistazo", descripcion: "Descargar e interfaz principal" },
              { minuto: 18, titulo: "Extensiones esenciales", descripcion: "Prettier, ESLint, Live Server y más" },
              { minuto: 45, titulo: "Atajos de teclado", descripcion: "Los 20 atajos más productivos" },
              { minuto: 80, titulo: "Multi-cursor y selección", descripcion: "Edición avanzada con múltiples cursores" },
              { minuto: 110, titulo: "Terminal integrada", descripcion: "Usar la terminal sin salir del editor" },
              { minuto: 140, titulo: "Snippets personalizados", descripcion: "Crear tus propios snippets" }
            ]
          }
        ]
      },
      {
        nombre: "Frontend Básico",
        color: "#ec4899",
        temas: [
          {
            id: "html",
            nombre: "HTML5",
            emoji: "🏗️",
            videoId: "MJkdaVFHrto",
            descripcion: "Estructura web con HTML5 semántico: etiquetas, formularios, accesibilidad, SEO y buenas prácticas.",
            highlights: [
              { minuto: 0, titulo: "Estructura HTML básica", descripcion: "DOCTYPE, head, body y metadatos" },
              { minuto: 25, titulo: "Etiquetas de texto", descripcion: "h1-h6, p, span, strong, em" },
              { minuto: 50, titulo: "Enlaces e imágenes", descripcion: "a, img, figure y atributos" },
              { minuto: 85, titulo: "Listas y tablas", descripcion: "ul, ol, li, table, thead, tbody" },
              { minuto: 120, titulo: "Formularios", descripcion: "form, input types, label, validación" },
              { minuto: 160, titulo: "HTML semántico", descripcion: "header, nav, main, section, article, footer" },
              { minuto: 200, titulo: "Accesibilidad (a11y)", descripcion: "ARIA roles, alt text, navegación por teclado" }
            ],
            capitulos: [
              {
                titulo: "Tu primera página web",
                videoId: "MJkdaVFHrto",
                duracion: "20 min",
                highlights: [
                  { minuto: 0, titulo: "Crear el archivo", descripcion: "Crear index.html y estructura base" },
                  { minuto: 7, titulo: "Etiquetas básicas", descripcion: "Headings, párrafos y formato" },
                  { minuto: 14, titulo: "Ver en el navegador", descripcion: "Abrir con Live Server" }
                ]
              },
              {
                titulo: "Formularios completos",
                videoId: "MJkdaVFHrto",
                duracion: "30 min",
                highlights: [
                  { minuto: 0, titulo: "Input types", descripcion: "text, email, password, number, date" },
                  { minuto: 12, titulo: "Select y textarea", descripcion: "Menús desplegables y áreas de texto" },
                  { minuto: 22, titulo: "Validación HTML", descripcion: "required, pattern, min, max" }
                ]
              }
            ]
          },
          {
            id: "css",
            nombre: "CSS3",
            emoji: "🎨",
            videoId: "wZniZEbPAzs",
            descripcion: "Estilos y diseño visual: selectores, box model, Flexbox, Grid, animaciones, responsive design y custom properties.",
            highlights: [
              { minuto: 0, titulo: "Sintaxis y selectores", descripcion: "Selectores básicos, combinadores y especificidad" },
              { minuto: 35, titulo: "Box Model", descripcion: "margin, padding, border, content y box-sizing" },
              { minuto: 70, titulo: "Flexbox", descripcion: "Diseño unidimensional flexible" },
              { minuto: 120, titulo: "CSS Grid", descripcion: "Diseño bidimensional con grid" },
              { minuto: 170, titulo: "Responsive Design", descripcion: "Media queries y mobile-first" },
              { minuto: 210, titulo: "Animaciones", descripcion: "transitions, keyframes y transform" },
              { minuto: 250, titulo: "Custom Properties", descripcion: "Variables CSS y temas dinámicos" }
            ]
          },
          {
            id: "responsive",
            nombre: "Responsive",
            emoji: "📱",
            videoId: "K24lUqcT0Ms",
            descripcion: "Diseño adaptable a todos los dispositivos: media queries, unidades relativas, imágenes responsivas y mobile-first.",
            highlights: [
              { minuto: 0, titulo: "¿Qué es responsive?", descripcion: "Concepto y viewport meta tag" },
              { minuto: 20, titulo: "Unidades relativas", descripcion: "em, rem, vw, vh, % y cuándo usar cada una" },
              { minuto: 50, titulo: "Media queries", descripcion: "Breakpoints y estrategia mobile-first" },
              { minuto: 85, titulo: "Imágenes responsivas", descripcion: "srcset, sizes y picture element" },
              { minuto: 115, titulo: "Layouts flexibles", descripcion: "Patrones comunes de diseño responsive" }
            ]
          },
          {
            id: "sass",
            nombre: "Sass / SCSS",
            emoji: "💅",
            videoId: "Zz6eOVaaelI",
            descripcion: "Preprocesador CSS: variables, nesting, mixins, funciones, partials y arquitectura de estilos escalable.",
            highlights: [
              { minuto: 0, titulo: "¿Qué es Sass?", descripcion: "Introducción y diferencia con CSS" },
              { minuto: 15, titulo: "Instalación", descripcion: "npm, compilación y watch mode" },
              { minuto: 35, titulo: "Variables y nesting", descripcion: "$ variables y anidamiento de selectores" },
              { minuto: 60, titulo: "Mixins y funciones", descripcion: "Reutilizar bloques de código CSS" },
              { minuto: 90, titulo: "Partials e imports", descripcion: "Organizar archivos SCSS" },
              { minuto: 120, titulo: "Arquitectura 7-1", descripcion: "Estructura de carpetas profesional" }
            ]
          }
        ]
      },
      {
        nombre: "JavaScript",
        color: "#eab308",
        temas: [
          {
            id: "js-basico",
            nombre: "JS Básico",
            emoji: "⚡",
            videoId: "W6NZfCJ0ERc",
            descripcion: "Fundamentos de JavaScript: variables, tipos, operadores, condicionales, bucles, funciones y scope.",
            highlights: [
              { minuto: 0, titulo: "Variables y tipos", descripcion: "let, const, string, number, boolean, null, undefined" },
              { minuto: 30, titulo: "Operadores", descripcion: "Aritméticos, comparación, lógicos y asignación" },
              { minuto: 55, titulo: "Condicionales", descripcion: "if, else, switch, ternario" },
              { minuto: 85, titulo: "Bucles", descripcion: "for, while, do-while, for...of" },
              { minuto: 120, titulo: "Funciones", descripcion: "Declaración, expresión, arrow functions" },
              { minuto: 160, titulo: "Scope y closures", descripcion: "Ámbito de variables y funciones clausura" },
              { minuto: 200, titulo: "Arrays", descripcion: "Métodos: map, filter, reduce, find, forEach" },
              { minuto: 245, titulo: "Objetos", descripcion: "Propiedades, métodos, destructuring, spread" }
            ],
            capitulos: [
              {
                titulo: "Variables y tipos de dato",
                videoId: "W6NZfCJ0ERc",
                duracion: "15 min",
                highlights: [
                  { minuto: 0, titulo: "let vs const", descripcion: "Cuándo usar cada uno" },
                  { minuto: 5, titulo: "Tipos primitivos", descripcion: "string, number, boolean" },
                  { minuto: 10, titulo: "Conversión de tipos", descripcion: "Coerción implícita y explícita" }
                ]
              },
              {
                titulo: "Funciones en profundidad",
                videoId: "W6NZfCJ0ERc",
                duracion: "20 min",
                highlights: [
                  { minuto: 0, titulo: "Function declaration", descripcion: "Sintaxis clásica y hoisting" },
                  { minuto: 8, titulo: "Arrow functions", descripcion: "Sintaxis corta y this" },
                  { minuto: 15, titulo: "Callbacks", descripcion: "Funciones como argumento" }
                ]
              }
            ]
          },
          {
            id: "js-dom",
            nombre: "DOM & Eventos",
            emoji: "🌐",
            videoId: "koiPBYr3PbA",
            descripcion: "Manipulación del DOM: seleccionar elementos, modificar contenido, manejar eventos, delegación y formularios.",
            highlights: [
              { minuto: 0, titulo: "¿Qué es el DOM?", descripcion: "Document Object Model y su estructura de árbol" },
              { minuto: 20, titulo: "Seleccionar elementos", descripcion: "querySelector, getElementById, querySelectorAll" },
              { minuto: 45, titulo: "Modificar elementos", descripcion: "textContent, innerHTML, classList, style" },
              { minuto: 75, titulo: "Crear y eliminar", descripcion: "createElement, appendChild, remove" },
              { minuto: 105, titulo: "Eventos", descripcion: "addEventListener, event object, propagación" },
              { minuto: 140, titulo: "Delegación de eventos", descripcion: "Event delegation y performance" },
              { minuto: 175, titulo: "Formularios con JS", descripcion: "FormData, validación y submit" }
            ]
          },
          {
            id: "js-async",
            nombre: "JS Async",
            emoji: "🔄",
            videoId: "ZYb_ZU8LNxs",
            descripcion: "Programación asíncrona: callbacks, promesas, async/await, fetch API y manejo de errores.",
            highlights: [
              { minuto: 0, titulo: "Sincrónico vs asincrónico", descripcion: "Event loop y call stack" },
              { minuto: 25, titulo: "Callbacks", descripcion: "Patrón callback y callback hell" },
              { minuto: 50, titulo: "Promesas", descripcion: "Promise, then, catch, finally" },
              { minuto: 85, titulo: "Async / Await", descripcion: "Sintaxis moderna para código asincrónico" },
              { minuto: 115, titulo: "Fetch API", descripcion: "Peticiones HTTP, JSON, headers" },
              { minuto: 150, titulo: "Manejo de errores", descripcion: "try/catch, errores de red, HTTP status" },
              { minuto: 185, titulo: "Promise.all y race", descripcion: "Ejecutar promesas en paralelo" }
            ]
          },
          {
            id: "js-modules",
            nombre: "ES Modules",
            emoji: "📦",
            videoId: "cRHQNNcYf6s",
            descripcion: "Sistema de módulos de JavaScript: import/export, módulos por defecto, dinámicos y organización del código.",
            highlights: [
              { minuto: 0, titulo: "¿Por qué módulos?", descripcion: "Problemas del scope global" },
              { minuto: 15, titulo: "export e import", descripcion: "Named exports e imports" },
              { minuto: 35, titulo: "Default exports", descripcion: "Export default y cuándo usarlo" },
              { minuto: 55, titulo: "Re-exports", descripcion: "Barrel files y re-exportación" },
              { minuto: 75, titulo: "Dynamic imports", descripcion: "import() y lazy loading" },
              { minuto: 95, titulo: "Organización de proyecto", descripcion: "Estructura de carpetas y convenciones" }
            ]
          }
        ]
      }
    ]
  }
];
