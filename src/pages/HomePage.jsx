import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const data = await getProducts();
      setProducts(data.slice(0, 5)); // Mostrar solo 5 productos en home
      setLoading(false);
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white z-10" />
        <div className="container mx-auto px-4 text-center relative z-20">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-none">
            MAISON ÉLAN
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-gray-600 max-w-3xl mx-auto font-light">
            Casa de moda con Elegancia y Distinción
          </p>
          <Link
            to="/products"
            className="inline-block bg-[#751718] text-white px-16 py-5 text-sm uppercase tracking-widest hover:bg-[#52130c] transition-all transform hover:scale-105"
          >
            Explorar Colección
          </Link>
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
