---

# Documentación Técnica: Aplicaciones Web Interactivas

## Trabajo Práctico 02 — Programación Web Avanzada (Sexto Curso)

### Universidad Nacional de Villarrica del Espíritu Santo (UNVES)

Este repositorio centraliza el desarrollo de 5 soluciones web interactivas diseñadas con arquitectura frontend limpia (**HTML5, CSS3 Nativo y JavaScript Moderno ES6**). Todas las soluciones se ejecutan bajo un entorno monorrepisitorio modularizado y son accesibles mediante una interfaz de distribución centralizada.

---

### 1. Arquitectura del Repositorio

Para garantizar la escalabilidad y el orden exigido en los indicadores, se diseñó un menú indexado global que distribuye de forma asíncrona la navegación hacia los 5 submódulos del proyecto:

```bash
📂 TP2-WebAvanzada/
├── 📄 index.html                # Menú e índice central del TP02
├── 📂 facturacion/               # TEMA 1: Sistema de Facturación Comercial
│   ├── index.html, 📂 css/, 📂 js/
├── 📂 dashboard/                 # TEMA 2: Dashboard de Rendimiento Escolar
│   ├── index.html, 📂 css/, 📂 js/
├── 📂 certificados/              # TEMA 3: Generador Automático de Diplomas
│   ├── index.html, 📂 css/, 📂 js/, 📂 img/
├── 📂 carrito/                   # TEMA 4: Tienda Online y Carrito de Compras
│   ├── index.html, 📂 css/, 📂 js/
└── 📂 agenda/                    # TEMA 5: Agenda Inteligente con LocalStorage
    ├── index.html, 📂 css/, 📂 js/

```

---

### 2. Desglose Técnico de los Módulos Desarrollados

#### 🧾 TEMA 1: Sistema de Facturación Comercial

* 
**Descripción:** Aplicación transaccional orientada al comercio local que automatiza el proceso de cotización y facturación.


* **Características Clave:**
* Generación algorítmica automatizada del número de factura al cargar el DOM.


* Inserción dinámica de filas de productos mediante manipulación directa del árbol de nodos (`DOM`).


* Escucha de eventos en tiempo real (`input`) para calcular instantáneamente los subtotales, recargo de IVA (10%) y el costo total final.


* Algoritmo de validación de campos que impide la generación de reportes si no se registra el nombre del cliente o si el carrito está vacío.





#### 📊 TEMA 2: Dashboard de Rendimiento Escolar

* 
**Descripción:** Tablero analítico educativo que evalúa las calificaciones de grupos de estudiantes en base a la escala del 1 al 5.


* **Características Clave:**
* Almacenamiento dinámico de datos estructurados dentro de un array de objetos (`listaAlumnos`).


* Generación visual de barras de progreso horizontales cuyos colores mutan dinámicamente según la calificación (Verde: Alto, Amarillo: Regular, Rojo: Crítico).


* Cálculo automático en tiempo real del promedio general del curso y de la cantidad de alumnos.


* Alertas y condicionales lógicos para evitar la inserción de datos fuera del rango académico válido.





#### 🎓 TEMA 3: Generador de Certificados Universitarios

* 
**Descripción:** Herramienta institucional personalizada con el branding de la **Facultad Politécnica de la UNVES** para la emisión y renderizado de diplomas.


* **Características Clave:**
* Panel de control responsivo en la zona superior para configurar en tiempo real el nombre del participante, curso y fecha de expedición.


* Formateo nativo de fechas a formato de texto extendido (`toLocaleDateString`) para su correcta lectura legal.


* Uso de estilos CSS avanzados emulando bordes tipográficos y diseño de diplomas tradicionales (*double borders*).





#### 🛒 TEMA 4: Carrito de Compras (Tech-Shop)

* 
**Descripción:** Plataforma de comercio electrónico interactiva que procesa listados de productos de forma dinámica.


* **Características Clave:**
* Barra de filtrado dinámico mediante la propiedad `oninput` que evalúa las cadenas de texto escritas por el usuario para ocultar o mostrar productos en tiempo real.


* Persistencia de los elementos seleccionados en el carrito reflejados instantáneamente en el bloque del desglose del total acumulado.





#### 📅 TEMA 5: Agenda Inteligente

* **Descripción:** Agenda de eventos y compromisos diarios dotada de capacidades de persistencia persistente e ininterrumpida.
* **Características Clave:**
* Integración completa con la API de **`LocalStorage`** para almacenar, leer y conservar los eventos registrados aun si el navegador es cerrado.
* Sistema interactivo **CRUD** integrado que permite agregar, editar los campos de un registro previo y eliminar elementos mediante confirmaciones lógicas del sistema.
* Ordenamiento cronológico automático de los eventos por fecha.



---

### 3. Stack y Patrones de Diseño Utilizados

1. 
**CSS Variable-Driven Design (`:root`):** Control y mantenimiento de paletas de colores unificadas a través de variables CSS nativas.


2. 
**Clean DOM Manipulation:** Uso estricto de selectores eficientes (`querySelectorAll`, `getElementById`) y bucles nativos (`forEach`) para procesar e iterar sobre los conjuntos de datos recopilados.


3. **Engine Print Layout (`@media print`):** Todas las aplicaciones integran hojas de estilos específicas para impresión. Al pulsar el botón "Generar PDF", el motor CSS oculta automáticamente los paneles de configuración, botones y formularios de carga (`.no-print`) , garantizando que el PDF resultante muestre única y exclusivamente la Factura limpia, el Reporte Académico o el Certificado a pantalla completa.



---

### 4. Instrucciones para Ejecución Local

Al ser un proyecto desarrollado puramente sobre el lado del cliente (Frontend nativo), no requiere de compiladores pesados ni servidores de backend activos:

1. Descargue o clone el repositorio en su espacio de trabajo.
2. Ejecute el archivo raíz `index.html` en su navegador preferido.


3. Utilice el menú interactivo para navegar de forma transparente entre las 5 soluciones del Trabajo Práctico.



---

