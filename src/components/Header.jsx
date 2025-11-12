import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { getItemsCount } = useCart();
  const itemsCount = getItemsCount();

  return (
    <header className="bg-white border-b-2 border-black sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-black tracking-tight">
            MAISON ÉLAN
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className="text-sm uppercase tracking-wider hover:text-[#751718] transition-colors"
            >
              Inicio
            </Link>
            <Link 
              to="/products" 
              className="text-sm uppercase tracking-wider hover:text-[#751718] transition-colors"
            >
              Productos
            </Link>
          </nav>

          {/* Cart Icon */}
          <Link 
            to="/cart" 
            className="relative hover:text-[#751718] transition-colors"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="square" 
                strokeLinejoin="miter" 
                strokeWidth={2} 
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" 
              />
            </svg>
            {itemsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#751718] text-white text-xs w-5 h-5 flex items-center justify-center">
                {itemsCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav className="md:hidden border-t border-gray-200 py-3">
        <div className="container mx-auto px-4 flex justify-center gap-8">
          <Link 
            to="/" 
            className="text-xs uppercase tracking-wider hover:text-[#751718] transition-colors"
          >
            Inicio
          </Link>
          <Link 
            to="/products" 
            className="text-xs uppercase tracking-wider hover:text-[#751718] transition-colors"
          >
            Productos
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
