// Productos hardcodeados (sacados de Back/public/*.html).
// Temporal: se reemplaza por PocketBase. Mientras tanto, el resto de la app
// solo usa getProductos / getProductoById / getCategorias, así que al migrar
// alcanza con cambiar el cuerpo de estas funciones.

export interface Categoria {
  id_category: number;
  name: string;
}

export interface Producto {
  product_id: number;
  product_name: string;
  price: number;
  id_category: number;
  product_description: string;
  stock: number;
  image: string;
}

export const categorias: Categoria[] = [
  { id_category: 1, name: "Periféricos" },
  { id_category: 2, name: "Procesadores" },
  { id_category: 3, name: "Gabinetes" },
  { id_category: 4, name: "Audio" },
  { id_category: 5, name: "Placas de video" },
  { id_category: 6, name: "Streaming" },
];

// Fotos de Unsplash (licencia libre) para los productos de ejemplo
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=800&q=80&auto=format&fit=crop`;

export const productos: Producto[] = [
  {
    product_id: 1,
    product_name: "Micrófono HyperX QuadCast S",
    price: 224990,
    id_category: 6,
    product_description:
      "Dispositivos compatibles: PC. Cable de 3 m. Conector de salida: USB. Frecuencia: 20 Hz – 20 kHz. Tiene luz LED. Incluye 1 cable. Alta resolución.",
    stock: 10,
    image:
      "https://row.hyperx.com/cdn/shop/products/hyperx_quadcast_s_1_front_1600x.jpg?v=1662435227",
  },
  {
    product_id: 2,
    product_name: "AMD Ryzen 5 5600",
    price: 788009,
    id_category: 2,
    product_description: "Procesador AMD Ryzen 5 5600.",
    stock: 10,
    image:
      "https://falabella.scene7.com/is/image/FalabellaPE/gsc_121605280_3107671_1?wid=800&hei=800&qlt=70",
  },
  {
    product_id: 3,
    product_name: "Gabinete Andromeda",
    price: 135000,
    id_category: 3,
    product_description: "Gabinete Andromeda.",
    stock: 10,
    image: "https://levelupworld.com/assets/img/dt/gabinetes/andromeda/andromeda.png",
  },
  {
    product_id: 4,
    product_name: "Teclado mecánico 75% retroiluminado",
    price: 129990,
    id_category: 1,
    product_description:
      "Formato compacto 75% con switches mecánicos. Conexión USB-C y Bluetooth. Teclas de doble inyección y retroiluminación blanca.",
    stock: 15,
    image: unsplash("1618384887929-16ec33fab9ef"),
  },
  {
    product_id: 5,
    product_name: "Mouse gamer inalámbrico",
    price: 64990,
    id_category: 1,
    product_description:
      "Sensor óptico de alta precisión, conexión inalámbrica de baja latencia y 6 botones programables. Hasta 250 horas de batería.",
    stock: 25,
    image: unsplash("1527814050087-3793815479db"),
  },
  {
    product_id: 6,
    product_name: "Teclado slim USB",
    price: 32990,
    id_category: 1,
    product_description:
      "Teclado de perfil bajo con teclado numérico. Teclas silenciosas, conexión USB plug & play.",
    stock: 30,
    image: unsplash("1541140532154-b024d705b90a"),
  },
  {
    product_id: 7,
    product_name: "Auriculares over-ear cerrados",
    price: 159990,
    id_category: 4,
    product_description:
      "Diseño cerrado para aislar el ruido, almohadillas de espuma viscoelástica y drivers de 50 mm. Ideales para monitorear tu stream.",
    stock: 12,
    image: unsplash("1599669454699-248893623440"),
  },
  {
    product_id: 8,
    product_name: "Auriculares Bluetooth plegables",
    price: 89990,
    id_category: 4,
    product_description:
      "Inalámbricos con Bluetooth 5.0, plegables y livianos. Hasta 30 horas de autonomía y micrófono integrado.",
    stock: 20,
    image: unsplash("1505740420928-5e560c06d30e"),
  },
  {
    product_id: 9,
    product_name: "Placa de video 8 GB GDDR6",
    price: 649990,
    id_category: 5,
    product_description:
      "8 GB GDDR6, doble ventilador y salidas HDMI 2.1 y DisplayPort. Pensada para jugar y transmitir en 1080p/1440p.",
    stock: 6,
    image: unsplash("1591488320449-011701bb6704"),
  },
  {
    product_id: 10,
    product_name: "Webcam Full HD 60 fps",
    price: 119990,
    id_category: 6,
    product_description:
      "1080p a 60 fps con enfoque automático y corrección de luz. Clip ajustable para monitor y conexión USB-C.",
    stock: 18,
    image: unsplash("1623949556303-b0d17d198863"),
  },
];

export async function getProductos(): Promise<Producto[]> {
  return productos;
}

export async function getProductoById(id: number | string): Promise<Producto | undefined> {
  return productos.find((p) => p.product_id === Number(id));
}

export async function getCategorias(): Promise<Categoria[]> {
  return categorias;
}
