import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Imágenes del carrusel - puedes reemplazar estas URLs con tus propias imágenes
  const carouselImages = [
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&q=80',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1920&q=80'
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const data = await getProducts();
      setProducts(data.slice(0, 5)); // Mostrar solo 5 productos en home
      setLoading(false);
    };
    fetchProducts();
  }, []);

  // Carrusel automático
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000); // Cambia cada 5 segundos

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  return (
    <div className="min-h-[90vh] ">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Carrusel de fondo */}
        <div className="absolute inset-0 z-0">
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          ))}
        </div>
        
        {/* Overlay oscuro para mejor legibilidad */}
        <div className="absolute inset-0 bg-black/40 z-5" />
        
        {/* Gradiente para mezclar con el contenido inferior */}
        <div className="absolute inset-0  z-10" />
        
        {/* Contenido del Hero */}
        <div className="container mx-auto px-4 text-center relative z-20">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-none text-white drop-shadow-2xl">
            MAISON ÉLAN
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-white max-w-3xl mx-auto font-light drop-shadow-lg">
            Casa de moda con Elegancia y Distinción
          </p>
          <Link
            to="/products"
            className="inline-block bg-[#751718] text-white px-16 py-5 text-sm uppercase tracking-widest hover:bg-[#52130c] transition-all transform hover:scale-105 shadow-2xl"
          >
            Explorar Colección
          </Link>
        </div>

        {/* Indicadores del carrusel */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? 'bg-white w-8' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Features */}
      

      {/* Featured Products */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">Productos Destacados</h2>
              <p className="text-gray-600">Lo mejor de nuestra colección</p>
            </div>
            <Link 
              to="/products" 
              className="hidden md:inline-flex items-center gap-2 text-sm uppercase tracking-wider hover:text-[#751718] transition-colors"
            >
              Ver Todos 
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-gray-300 mb-3" />
                <div className="space-y-3">
                  <div className="h-4 bg-gray-300" />
                  <div className="h-4 bg-gray-300 w-2/3" />
                  <div className="h-6 bg-gray-300 w-1/3" />
                  <div className="h-10 bg-gray-300" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
        <div className="text-center mt-12 md:hidden">
          <Link 
            to="/products" 
            className="inline-block bg-black text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-[#751718] transition-colors"
          >
            Ver Todos los Productos
          </Link>
        </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
