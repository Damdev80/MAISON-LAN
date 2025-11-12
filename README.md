# MAISON ÉLAN - Casa de Moda Femenina

Ecommerce frontend desarrollado con React, Vite y Tailwind CSS.

## 🚀 Características

- ✅ **Diseño Elegante**: Sin bordes redondeados, tipografía limpia, espacios bien definidos
- ✅ **Selector de Talla y Color**: Al agregar productos al carrito
- ✅ **Carrito de Compras**: Persistente con localStorage
- ✅ **Alertas con SweetAlert2**: Notificaciones elegantes
- ✅ **Checkout Simplificado**: Proceso de compra rápido y fácil
- ✅ **Catálogo PDF Descargable**: Genera catálogo con todos los productos
- ✅ **Productos Reales**: Catálogo con productos de la marca
- ✅ **Responsive**: Diseño adaptable a todos los dispositivos

## 🎨 Paleta de Colores

- **Principal**: `#751718` (Rojo oscuro)
- **Secundario**: `#52130c` (Marrón oscuro)
- **Fondo**: `#FFFFFF` (Blanco)
- **Texto**: `#000000` (Negro)

## 📦 Instalación

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm run dev

# Construir para producción
pnpm run build

# Vista previa de build
pnpm run preview
```

## 📁 Estructura del Proyecto

```
src/
├── components/        # Componentes reutilizables
│   ├── Header.jsx
│   ├── Footer.jsx
│   └── ProductCard.jsx
├── pages/            # Páginas principales
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   ├── ProductDetailPage.jsx
│   ├── CartPage.jsx
│   └── CheckoutPage.jsx
├── context/          # Estado global
│   └── CartContext.jsx
├── services/         # Servicios de API
│   └── api.js
└── index.css         # Estilos Tailwind
```

## 🛒 Funcionalidades del Carrito

- Agregar productos con talla y color seleccionados
- Modificar cantidades
- Eliminar productos
- Persistencia en localStorage
- Cálculo automático de totales

## 📝 Tallas Disponibles

- XS, S, M (por defecto), L, XL

## 🎨 Colores Disponibles

- Negro, Blanco, Gris, Beige

## 📄 Catálogo PDF

Para agregar el catálogo PDF:

1. Coloca tu archivo PDF en la carpeta `public/` con el nombre `catalogo.pdf`
2. El botón en el footer descargará automáticamente el archivo

O bien, actualiza la función `handleDownloadCatalog` en `Footer.jsx`.

## 🔧 Tecnologías

- **React 19**: Framework UI
- **Vite 7**: Build tool
- **Tailwind CSS 4**: Estilos utility-first
- **React Router 7**: Navegación
- **SweetAlert2**: Alertas personalizadas
- **Fake Store API**: Datos de productos ficticios

## 📱 Páginas

- **Home** (`/`): Página principal con productos destacados
- **Productos** (`/products`): Catálogo completo con filtros
- **Detalle** (`/product/:id`): Información del producto
- **Carrito** (`/cart`): Resumen de compra
- **Checkout** (`/checkout`): Finalizar pedido

---

Desarrollado con ❤️ usando React + Vite
