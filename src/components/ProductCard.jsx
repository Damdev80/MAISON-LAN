import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import AddToCartModal from './AddToCartModal';
import CartConfirmModal from './CartConfirmModal';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleAddToCart = (size, color) => {
    addToCart(product, 1, size, color);
    setShowOptionsModal(false);
    setShowConfirmModal(true);
  };

  const handleButtonClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowOptionsModal(true);
  };

  return (
    <div className="group">
      <Link to={`/product/${product.id}`} className="block">
        {/* Image */}
        <div className="aspect-[3/4] bg-gray-50 overflow-hidden relative mb-3">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Info */}
        <div>
          <h3 className="text-sm mb-2 line-clamp-2 min-h-[2.5rem] leading-tight">
            {product.title}
          </h3>
          
          <div className="flex items-center justify-between mb-3">
            <span className="text-base font-medium">
              ${product.price > 0 ? product.price.toLocaleString('es-CO') : 'Catálogo'}
            </span>
            
            {product.rating && (
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <span>★</span>
                <span>{product.rating.rate}</span>
              </div>
            )}
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <button
        onClick={handleButtonClick}
        className="w-full bg-black text-white py-2.5 text-xs uppercase tracking-widest hover:bg-[#751718] transition-colors"
      >
        Agregar
      </button>

      {/* Modals */}
      <AddToCartModal
        isOpen={showOptionsModal}
        onClose={() => setShowOptionsModal(false)}
        onAddToCart={handleAddToCart}
        productName={product.title}
      />
      <CartConfirmModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
      />
    </div>
  );
};

export default ProductCard;
