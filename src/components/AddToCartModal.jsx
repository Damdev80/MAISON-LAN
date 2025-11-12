import { useState } from 'react';

const AddToCartModal = ({ isOpen, onClose, onAddToCart, productName }) => {
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Negro');

  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const colors = [
    { name: 'Negro', value: '#000000' },
    { name: 'Blanco', value: '#FFFFFF' },
    { name: 'Gris', value: '#808080' },
    { name: 'Beige', value: '#F5F5DC' },
  ];

  const handleSubmit = () => {
    onAddToCart(selectedSize, selectedColor);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full p-6">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-xl font-bold">Selecciona opciones</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-black">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="text-sm text-gray-600 mb-6">{productName}</p>

        {/* Tallas */}
        <div className="mb-6">
          <label className="block text-sm font-bold mb-3 uppercase tracking-wider">Talla</label>
          <div className="flex gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 border transition-colors ${
                  selectedSize === size
                    ? 'border-black bg-black text-white'
                    : 'border-gray-300 hover:border-black'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Colores */}
        <div className="mb-6">
          <label className="block text-sm font-bold mb-3 uppercase tracking-wider">
            Color: {selectedColor}
          </label>
          <div className="flex gap-3">
            {colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={`w-10 h-10 border-2 transition-all ${
                  selectedColor === color.name
                    ? 'border-black scale-110'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
              >
                {color.value === '#FFFFFF' && (
                  <div className="w-full h-full border border-gray-200" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Botones */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 border border-black py-3 text-sm uppercase tracking-wider hover:bg-gray-100 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 bg-[#751718] text-white py-3 text-sm uppercase tracking-wider hover:bg-[#52130c] transition-colors"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddToCartModal;
