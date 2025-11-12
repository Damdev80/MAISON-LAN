import { useNavigate } from 'react-router-dom';

const CartConfirmModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white/10 backdrop-blur-lg bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full p-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold mb-2">¡Producto agregado!</h2>
          <p className="text-gray-600 text-sm">El producto se agregó correctamente al carrito</p>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => {
              navigate('/cart');
              onClose();
            }}
            className="w-full bg-[#751718] text-white py-3 text-sm uppercase tracking-wider hover:bg-[#52130c] transition-colors"
          >
            Ir al Carrito
          </button>
          <button
            onClick={onClose}
            className="w-full border border-black py-3 text-sm uppercase tracking-wider hover:bg-gray-100 transition-colors"
          >
            Seguir Comprando
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartConfirmModal;
