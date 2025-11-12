import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const { cart, getTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [processing, setProcessing] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación simple
    const requiredFields = ['name', 'email', 'phone', 'address'];
    const emptyFields = requiredFields.filter(field => !formData[field]);

    if (emptyFields.length > 0) {
      alert('Por favor completa todos los campos');
      return;
    }

    // Simular proceso de pago
    setProcessing(true);

    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 1500);
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-black text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold tracking-tight">Finalizar Compra</h1>
          <p className="text-gray-400 mt-2">Completa tu información para proceder</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Info */}
              <div className="border border-black p-6">
                <h2 className="text-xl font-bold mb-6 tracking-tight">Información de Contacto</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 uppercase tracking-wider">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-black focus:outline-none focus:border-[#751718]"
                      placeholder="Juan Pérez"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 uppercase tracking-wider">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-black focus:outline-none focus:border-[#751718]"
                      placeholder="correo@ejemplo.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 uppercase tracking-wider">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-black focus:outline-none focus:border-[#751718]"
                      placeholder="(123) 456-7890"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 uppercase tracking-wider">
                      Dirección de Envío *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows="3"
                      className="w-full px-4 py-3 border border-black focus:outline-none focus:border-[#751718]"
                      placeholder="Calle, Ciudad, Código Postal"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 border border-black p-4">
                <p className="text-sm text-gray-600">
                  <strong>Nota:</strong> Nos pondremos en contacto contigo para confirmar tu pedido y coordinar el pago.
                </p>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="w-full bg-[#751718] text-white py-4 px-6 text-sm uppercase tracking-wider hover:bg-[#52130c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {processing ? 'Procesando...' : `Confirmar Pedido - $${getTotal().toLocaleString('es-CO')}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="border border-black p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6 tracking-tight">Resumen</h2>
              
              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3 text-sm">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 object-cover border border-gray-200"
                    />
                    <div className="flex-1">
                      <p className="font-medium line-clamp-2 mb-1">{item.title}</p>
                      <p className="text-gray-500">Cant: {item.quantity}</p>
                    </div>
                    <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-300 pt-4 space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${getTotal().toLocaleString('es-CO')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Envío</span>
                  <span className="font-medium">Gratis</span>
                </div>
                <div className="border-t border-gray-300 pt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>${getTotal().toLocaleString('es-CO')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
