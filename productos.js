/* ============================================================
   PRODUCTOS — Siete Colores
   ------------------------------------------------------------
   👇 ESTE ES EL ÚNICO ARCHIVO QUE TU MAMÁ NECESITA EDITAR
   para agregar, quitar o cambiar productos.

   Para cada producto, copia un bloque { ... } y cambia:
     nombre     -> el nombre del producto
     precio     -> el precio (solo el número, sin puntos)
     categoria  -> "leggings", "tops", "conjuntos" o "chaquetas"
     descripcion-> frase corta
     etiqueta   -> texto pequeño (ej "Nuevo", "Más vendido"), o ""
     imagen     -> ruta de la foto. Pon las fotos en la carpeta img/
                   ejemplo: "img/legging-morado.jpg"
                   (si la dejas en "", se muestra un placeholder)
   ============================================================ */

const NUMERO_WHATSAPP = "573137393426"; // WhatsApp de Siete Colores

const PRODUCTOS = [
  {
    nombre: "Legging Tiro Alto Lila",
    precio: 79900,
    categoria: "leggings",
    descripcion: "Compresión suave, no transparenta, ideal para gym y yoga.",
    etiqueta: "Más vendido",
    imagen: "" // ej: "img/legging-lila.jpg"
  },
  {
    nombre: "Top Deportivo Morado",
    precio: 49900,
    categoria: "tops",
    descripcion: "Soporte medio, copas removibles y tela transpirable.",
    etiqueta: "Nuevo",
    imagen: ""
  },
  {
    nombre: "Conjunto Activo Blanco",
    precio: 129900,
    categoria: "conjuntos",
    descripcion: "Top + legging a juego. Tela suave que estiliza la figura.",
    etiqueta: "",
    imagen: ""
  },
  {
    nombre: "Chaqueta Ligera Lila",
    precio: 99900,
    categoria: "chaquetas",
    descripcion: "Perfecta para el frío de la mañana. Liviana y con capucha.",
    etiqueta: "",
    imagen: ""
  },
  {
    nombre: "Legging Print Geométrico",
    precio: 84900,
    categoria: "leggings",
    descripcion: "Estampado exclusivo en tonos morados. Cintura de control.",
    etiqueta: "",
    imagen: ""
  },
  {
    nombre: "Top Cruzado Espalda",
    precio: 54900,
    categoria: "tops",
    descripcion: "Diseño cruzado en la espalda, elegante y deportivo.",
    etiqueta: "Nuevo",
    imagen: ""
  },
  {
    nombre: "Conjunto Premium Morado",
    precio: 149900,
    categoria: "conjuntos",
    descripcion: "Línea premium. Tela de alta gama con acabado mate.",
    etiqueta: "Edición limitada",
    imagen: ""
  },
  {
    nombre: "Chaqueta Crop Blanca",
    precio: 109900,
    categoria: "chaquetas",
    descripcion: "Corte crop moderno, cierre completo y bolsillos laterales.",
    etiqueta: "",
    imagen: ""
  }
];
