// Productos locales con las imágenes reales
const localProducts = [
  {
    id: 1,
    title: 'Vestido Ojalillo Estampado',
    price: 370000,
    description: 'Elegante vestido con estampado exclusivo y detalles de ojalillos. Corte favorecedor con mangas globo. Perfecto para ocasiones especiales.',
    category: "women's clothing",
    image: '/IMG-20251111-WA0011.jpg',
    rating: { rate: 4.9, count: 145 }
  },
  {
    id: 2,
    title: 'Conjunto Estampado',
    price: 180000,
    description: 'Conjunto Estampado elegante tono palo de rosa. Mangas globo y escote cuadrado. Falda con volantes delicados.',
    category: "women's clothing",
    image: '/IMG-20251111-WA0013.jpg',
    rating: { rate: 4.9, count: 167 }
  },
  {
    id: 3,
    title: 'Vestido Tie Dye',
    price: 259999,
    description: 'Vestido corto con técnica tie dye en tonos rosas. Tirantes ajustables y falda con vuelo. Diseño juvenil y moderno.',
    category: "women's clothing",
    image: '/IMG-20251111-WA0014.jpg',
    rating: { rate: 4.7, count: 98 }
  },
  {
    id: 4,
    title: 'Vestido Color Palo de Rosa',
    price: 340000,
    description: 'Conjunto moderno de top strapless azul rey y pantalón negro. Diseño sofisticado con detalles de bolsillos. Perfecto para eventos formales.',
    category: "women's clothing",
    image: '/IMG-20251111-WA0015.jpg',
    rating: { rate: 4.8, count: 156 }
  },
  {
    id: 5,
    title: 'Conjunto Ojalillo',
    price: 295000,
    description: 'Conjunto de dos piezas en tono lila con estampado de flores. Top sin mangas con botones decorativos y short a juego. Elegante y cómodo.',
    category: "women's clothing",
    image: '/IMG-20251111-WA0016.jpg',
    rating: { rate: 4.9, count: 189 }
  }
];

export const getProducts = async () => {
  // Simular delay de API
  await new Promise(resolve => setTimeout(resolve, 500));
  return localProducts;
};

export const getProductById = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return localProducts.find(p => p.id === parseInt(id)) || null;
};

export const getCategories = async () => {
  return [
    { id: 1, name: 'Mujer', slug: 'women' },
    { id: 2, name: 'Hombre', slug: 'men' },
  ];
};
