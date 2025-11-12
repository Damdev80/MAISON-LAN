const Footer = () => {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4 tracking-tight">MAISON ÉLAN</h3>
            <p className="text-gray-400 text-sm">
              Moda elegante y sofisticada para cada ocasión.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-bold mb-4 uppercase tracking-wider">Enlaces</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-[#751718] transition-colors">
                  Sobre nosotros
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#751718] transition-colors">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#751718] transition-colors">
                  Política de privacidad
                </a>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-sm font-bold mb-4 uppercase tracking-wider">Contacto</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: info@maisonelan.com</li>
              <li>Tel: +57 300 123 4567</li>
              <li>Dir: Bogotá, Colombia</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 MAISON ÉLAN. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
