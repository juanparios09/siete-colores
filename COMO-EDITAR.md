# Siete Colores — Guía rápida 💜

Tu página web está lista. Aquí te explico cómo verla y cómo cambiar las cosas, paso a paso. **No necesitas saber programar.**

---

## 1. Ver la página en tu computador

Entra a la carpeta `siete-colores` y haz **doble clic** en el archivo **`index.html`**.
Se abrirá en tu navegador (Chrome, Edge, etc.). ¡Eso es todo!

---

## 2. Poner el WhatsApp real (¡importante!)

1. Abre el archivo **`productos.js`** con el Bloc de notas.
2. En la parte de arriba busca esta línea:
   ```
   const NUMERO_WHATSAPP = "573001234567";
   ```
3. Cambia el número por el de tu mamá, así: código de país **57** + el número, **sin** el `+`, sin espacios ni guiones.
   Ejemplo: si el número es `+57 312 456 7890`, queda `"573124567890"`.
4. Guarda el archivo.

> ⚠️ El número aparece en **3 archivos**: `productos.js`, y también en `index.html` (botones de arriba, abajo y el flotante). Si quieres, dime el número real y yo lo dejo cambiado en todos de una vez.

---

## 3. Agregar o cambiar productos

Abre **`productos.js`**. Cada producto es un bloque así:

```js
{
  nombre: "Legging Tiro Alto Lila",
  precio: 79900,
  categoria: "leggings",
  descripcion: "Compresión suave, no transparenta.",
  etiqueta: "Más vendido",
  imagen: "img/legging-lila.jpg"
},
```

- **nombre**: el nombre del producto.
- **precio**: solo el número, sin puntos (79900, no 79.900).
- **categoria**: una de estas → `leggings`, `tops`, `conjuntos`, `chaquetas`.
- **descripcion**: una frase corta.
- **etiqueta**: texto pequeño como "Nuevo" o "Más vendido". Déjalo vacío `""` si no quieres ninguna.
- **imagen**: la ruta de la foto (ver punto 4). Si la dejas vacía `""`, se muestra un recuadro de color.

Para agregar un producto nuevo, copia un bloque completo (desde `{` hasta `},`) y pégalo abajo. Guarda.

---

## 4. Poner las fotos

1. Guarda las fotos en la carpeta **`img`**.
2. Usa nombres sin espacios ni tildes: `legging-lila.jpg`.
3. En `productos.js`, escribe la ruta: `imagen: "img/legging-lila.jpg"`.

Fotos cuadradas (ej. 800x800) se ven mejor.

---

## 5. Redes sociales

En **`index.html`**, busca la palabra `socials` (cerca del final). Cambia los `href="#"` por los enlaces reales de Instagram, Facebook y TikTok.

---

## 6. Publicarla en internet (gratis)

Cuando esté lista, se puede subir gratis a **Netlify** o **GitHub Pages**. Dime cuando llegues a este punto y te guío paso a paso para que tenga su propia dirección web (ej. `sietecolores.netlify.app`).

---

¿Dudas? Solo pregúntale a Claude Code. 💜
