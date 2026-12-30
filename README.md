# Portfolio

Portfolio de Santino Casolati en Vue 3, Tailwind CSS y Lenis (scroll suave), en español e inglés.

- `/`: landing para elegir perfil. También es lo que se ve en cualquier URL desconocida.
- `/dev`: perfil Fullstack Developer.
- `/game`: perfil Game Developer.
- `?lang=es` o `?lang=en` fuerza el idioma. Sin eso se usa la última elección del visitante, o el idioma de su navegador.
- Modo oscuro por defecto, con un botón en el encabezado para pasar a claro. Se recuerda la elección.
- La pantalla de carga dura como mínimo lo que indica `--splash-time` en `index.html`.

## Desarrollo

```
npm install
npm run dev
```

## Editar el contenido

Los textos están en `src/content/`, separados del diseño:

- `dev.js` y `game.js`: el contenido de cada perfil.
- `shared.js`: links, educación, idiomas y textos de la interfaz.
- `meta.js`: título y descripción de cada página.

Cada texto es `{ es, en }`, o un string si es igual en los dos idiomas.

## Demos

Los proyectos de `demos.json` se publican como subpáginas de `/dev`. Este comando los construye y los copia a `public/dev/`:

```
npm run demos -- "<carpeta con los proyectos>" [slug]
```

`api` es la URL pública de la API de cada uno. Si está vacía, la demo usa la API local.

## Publicar en GitHub Pages

El código está en la rama `source`. `main` tiene el sitio construido, que es lo que sirve GitHub Pages.

```
npm run deploy
```

Construye el sitio y lo sube a `main`.
