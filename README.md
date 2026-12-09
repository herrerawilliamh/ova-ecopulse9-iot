# Del sensor al tablero

Bosquejo pedagógico de un objeto virtual de aprendizaje (OVA) de IoT para grado noveno, basado en el trabajo de EcoPulse 9.

**Pregunta guía:** ¿Cómo pasa un dato que veo en la pantalla OLED a convertirse en información que puedo consultar y usar para decidir en un tablero?

## Qué contiene

Portada, pregunta guía, objetivos, una ruta interactiva del dato (seis estaciones), cuatro etapas cortas y créditos con licencia. Cada etapa tiene explicación, actividad, evidencia de entrega y rúbrica.

Es la versión 0.1. Las actividades marcadas como "Por desarrollar" no tienen material completo todavía.

## Cómo verlo

Es un sitio estático sin dependencias. Abre `index.html` en el navegador o publícalo con GitHub Pages (Settings, Pages, rama `main`, carpeta raíz).

Las fuentes (Merriweather Sans y Atkinson Hyperlegible) se cargan desde Google Fonts. Sin internet, la página usa las fuentes del sistema y se ve igual de ordenada.

## Estructura

```
index.html         contenido del OVA
css/ova.css        estilos propios, solo con tokens de marca
js/ova.js          ruta del dato, tema claro y oscuro, menú
brand/             archivos de marca de WillEdTech (no se editan aquí)
scripts/           verificador de marca
brand.lock.json    registro de los archivos de marca
```

## Marca

Los archivos de `brand/` vienen del repositorio `willedtech/brand` (versión 3.8.1) y están registrados en `brand.lock.json`. Para comprobar que no se modificaron:

```
node scripts/brand-verify.mjs
```

Si un archivo de marca debe cambiar, el cambio se hace en `willedtech/brand` y se vuelve a sincronizar.

## Licencia

Texto y rúbricas: CC BY-SA 4.0. Código: MIT. Los archivos de `brand/` son de WillEdTech y no hacen parte de esas licencias. Detalle en `LICENCIA.md`.
