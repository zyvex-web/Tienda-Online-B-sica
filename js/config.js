/* CONTENIDO DE LA DEMO — edita solo este archivo. */
window.DEMO = {
  marca: {
    nombre: "Verde Hogar", eslogan: "Plantas & decoración", whatsapp: "51999666777", moneda: "S/", email: "hola@verdehogar.com",
    redes: { instagram: "https://instagram.com/", facebook: "https://facebook.com/", tiktok: "https://tiktok.com/" },
    colores: { primario: "#2f9e57", secundario: "#7ed957", acento: "#d9f99d", fondo: "#0c150e", superficie: "#132015", texto: "#eefaee", textoSuave: "#aecdb0" }
  },
  secciones: [
    { tipo: "hero", etiqueta: "🌿 Envíos a todo el país", titulo: "Llena tu casa de", resaltado: "vida verde",
      subtitulo: "Plantas de interior, macetas de diseño y todo para tu rincón favorito. Elígelas, agrégalas al carrito y pide por WhatsApp.",
      ctaPrimario: { texto: "Ver plantas", destino: "tienda" }, ctaSecundario: { texto: "Cómo cuidarlas", destino: "cuidado" },
      imagen: "https://picsum.photos/seed/verdehogar/900/1100", tarjeta: { titulo: "+3,000", texto: "plantas felices" },
      notas: ["Plantas sanas garantizadas", "Envío con cuidado", "Asesoría gratis"] },
    { tipo: "products", id: "tienda", menu: "Tienda", etiqueta: "Nuestra colección", titulo: "Elige tus favoritas", columnas: 4,
      items: [
        { nombre: "Monstera Deliciosa", precio: 45, tag: "Top", img: "https://loremflickr.com/500/500/monstera,plant?lock=1" },
        { nombre: "Pothos Dorado", precio: 25, img: "https://loremflickr.com/500/500/pothos,plant?lock=2" },
        { nombre: "Suculenta Mix", precio: 18, img: "https://loremflickr.com/500/500/succulent?lock=3" },
        { nombre: "Cactus Decorativo", precio: 22, img: "https://loremflickr.com/500/500/cactus?lock=4" },
        { nombre: "Maceta Cerámica", precio: 30, tag: "Nuevo", img: "https://loremflickr.com/500/500/ceramic,pot?lock=5" },
        { nombre: "Helecho Boston", precio: 28, img: "https://loremflickr.com/500/500/fern,plant?lock=6" },
        { nombre: "Lengua de Suegra", precio: 35, img: "https://loremflickr.com/500/500/sansevieria,plant?lock=7" },
        { nombre: "Kit de Jardinería", precio: 40, tag: "Combo", img: "https://loremflickr.com/500/500/gardening,tools?lock=8" }
      ] },
    { tipo: "split", id: "cuidado", menu: "Cuidado", etiqueta: "Te acompañamos", titulo: "No tienes que ser experto", alt: true,
      texto: "Cada planta llega con una guía de cuidado sencilla y tienes nuestra asesoría por WhatsApp cuando la necesites.",
      imagen: "https://picsum.photos/seed/vhcare/800/640", imagenIzq: true,
      puntos: ["Guía de cuidado incluida", "Asesoría gratuita por WhatsApp", "Garantía de planta sana"] },
    { tipo: "testimonios", etiqueta: "Clientes felices", titulo: "Lo que dicen de Verde Hogar",
      items: [
        { nombre: "Gabriela R.", rol: "Lima", texto: "Llegaron perfectas y súper bien empacadas. ¡Mi casa es otra!", avatar: "https://i.pravatar.cc/120?img=16" },
        { nombre: "Renzo M.", rol: "Miraflores", texto: "La asesoría fue clave, no sabía nada de plantas y ahora tengo un jardincito.", avatar: "https://i.pravatar.cc/120?img=33" },
        { nombre: "Lucía A.", rol: "Surco", texto: "Precios justos y plantas hermosas. Ya pedí por tercera vez.", avatar: "https://i.pravatar.cc/120?img=48" }
      ] },
    { tipo: "cta", titulo: "Dale vida a tu espacio", texto: "Arma tu carrito y envíanos tu pedido por WhatsApp. Te asesoramos gratis.", boton: "Escribir por WhatsApp", wa: "Hola Verde Hogar! Quiero hacer un pedido 🌿" }
  ]
};
