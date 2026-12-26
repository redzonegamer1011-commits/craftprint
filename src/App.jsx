import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShoppingBag,
  Search,
  ShieldCheck,
  Store,
  Upload,
  CheckCircle2,
  Clock,
  Printer,
  Package,
  Truck,
  Sparkles,
  Phone,
  HelpCircle,
  X,
  Plus,
  Minus,
  Trash2,
  Edit3,
  Lock,
  LogOut,
  Eye,
  CreditCard,
  Smartphone,
  Building2,
  AlertCircle,
  ChevronRight,
  Image as ImageIcon,
  Type,
  Filter,
  TrendingUp,
  Layers,
  Check,
  MessageSquare,
  Mail,
  ArrowRight
} from 'lucide-react';

// ==========================================
// CONSTANTS & INITIAL SEED DATA
// ==========================================

const ORDER_STATUSES = [
  { id: 'Order Placed', label: 'Order Placed', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  { id: 'In Design / Printing', label: 'In Design / Printing', icon: Printer, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  { id: 'Quality Check', label: 'Quality Check', icon: ShieldCheck, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  { id: 'Ready / Out for Delivery', label: 'Ready / Out for Delivery', icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  { id: 'Completed', label: 'Completed', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  { id: 'Cancelled', label: 'Cancelled', icon: X, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' },
];

const CATEGORIES = [
  'All',
  'Custom T-Shirts',
  'Mugs & Cups',
  'Bottles & Pens',
  'Photo Frames',
  'Gifts',
];

const STORAGE_KEYS = {
  PRODUCTS: 'prateek_products_v1',
  ORDERS: 'prateek_orders_v1',
  CART: 'prateek_cart_v1',
};

const BUSINESS_INFO = {
  name: 'PRATEEK PRINTERS',
  tagline: 'Rubber Stamps, ID Cards & Printers',
  address: 'Pillar No. C1757, D.No. 1-90/2/A, Main Rd, near Durgam Cheruvu Metro Station, Siddhi Vinayak Nagar, Madhapur, Hyderabad, Telangana 500081',
  mapsUrl: 'https://maps.app.goo.gl/bs3JTaWTemshrvHh7',
  logo: 'data:image/png;base64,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',
};

// Crisp, zero-broken-image SVG product artwork generators
const generateProductArtwork = (type, bgStart, bgEnd, accent) => {
  const svgs = {
    tshirt: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill="url(#g)" rx="16"/>
      <circle cx="200" cy="160" r="105" fill="#ffffff" fill-opacity="0.45"/>
      <path d="M135 80 L165 65 C180 82 220 82 235 65 L265 80 L305 115 L278 148 L255 132 L255 245 C255 253 249 258 242 258 L158 258 C151 258 145 253 145 245 L145 132 L122 148 L95 115 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
      <rect x="168" y="130" width="64" height="64" rx="8" fill="${accent}" fill-opacity="0.9"/>
      <text x="200" y="159" font-family="sans-serif" font-weight="800" font-size="11" fill="#ffffff" text-anchor="middle">YOUR</text>
      <text x="200" y="174" font-family="sans-serif" font-weight="800" font-size="11" fill="#ffffff" text-anchor="middle">DESIGN</text>
      <path d="M172 69 C185 88 215 88 228 69" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
    mug: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill="url(#g)" rx="16"/>
      <circle cx="200" cy="160" r="105" fill="#ffffff" fill-opacity="0.5"/>
      <path d="M250 130 C295 130 295 215 250 215" fill="none" stroke="#1e293b" stroke-width="18" stroke-linecap="round"/>
      <rect x="125" y="105" width="135" height="135" rx="14" fill="#1e293b"/>
      <ellipse cx="192.5" cy="108" rx="67.5" ry="12" fill="#334155"/>
      <ellipse cx="192.5" cy="108" rx="56" ry="8" fill="#451a03"/>
      <rect x="150" y="142" width="85" height="62" rx="8" fill="${accent}"/>
      <text x="192.5" y="170" font-family="sans-serif" font-weight="800" font-size="11" fill="#ffffff" text-anchor="middle">MAGIC</text>
      <text x="192.5" y="185" font-family="sans-serif" font-weight="800" font-size="10" fill="#fef3c7" text-anchor="middle">PRINT MUG</text>
      <path d="M170 86 Q176 74 170 62" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
      <path d="M195 82 Q201 68 195 54" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
      <path d="M218 86 Q224 74 218 62" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
    </svg>`,
    bottle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill="url(#g)" rx="16"/>
      <circle cx="200" cy="160" r="105" fill="#ffffff" fill-opacity="0.45"/>
      <rect x="178" y="48" width="44" height="22" rx="5" fill="#0f172a"/>
      <path d="M172 70 L228 70 L238 110 L238 252 C238 260 232 266 224 266 L176 266 C168 266 162 260 162 252 L162 110 Z" fill="#1e293b"/>
      <rect x="170" y="110" width="12" height="145" rx="6" fill="#ffffff" fill-opacity="0.12"/>
      <rect x="180" y="138" width="40" height="90" rx="6" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="2"/>
      <text x="200" y="185" font-family="sans-serif" font-weight="800" font-size="11" fill="#ffffff" text-anchor="middle" transform="rotate(-90 200 185)">YOUR NAME</text>
    </svg>`,
    pendiary: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill="url(#g)" rx="16"/>
      <circle cx="200" cy="160" r="105" fill="#ffffff" fill-opacity="0.5"/>
      <rect x="115" y="72" width="135" height="178" rx="10" fill="#1e293b"/>
      <rect x="115" y="72" width="18" height="178" rx="4" fill="#0f172a"/>
      <rect x="225" y="72" width="8" height="178" fill="${accent}"/>
      <rect x="150" y="128" width="60" height="28" rx="4" fill="#ffffff" fill-opacity="0.12" stroke="${accent}" stroke-width="1.5"/>
      <text x="180" y="146" font-family="sans-serif" font-weight="700" font-size="9" fill="#f8fafc" text-anchor="middle">ENGRAVED</text>
      <g transform="translate(275 82) rotate(12)">
        <rect x="0" y="0" width="14" height="145" rx="4" fill="#0f172a"/>
        <rect x="0" y="25" width="14" height="10" fill="${accent}"/>
        <polygon points="0,145 14,145 7,165" fill="#cbd5e1"/>
      </g>
    </svg>`,
    frame: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill="url(#g)" rx="16"/>
      <circle cx="200" cy="160" r="105" fill="#ffffff" fill-opacity="0.45"/>
      <rect x="108" y="66" width="184" height="188" rx="10" fill="#78350f"/>
      <rect x="122" y="80" width="156" height="160" rx="4" fill="#f8fafc"/>
      <rect x="136" y="94" width="128" height="110" rx="4" fill="#e0e7ff"/>
      <circle cx="170" cy="126" r="14" fill="#fbbf24"/>
      <path d="M136 184 L172 146 L202 172 L226 150 L264 184 L264 204 L136 204 Z" fill="#4f46e5" fill-opacity="0.75"/>
      <text x="200" y="226" font-family="sans-serif" font-weight="700" font-size="10" fill="#334155" text-anchor="middle">BEST MEMORIES</text>
    </svg>`,
    gift: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="400" height="320">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill="url(#g)" rx="16"/>
      <circle cx="200" cy="160" r="105" fill="#ffffff" fill-opacity="0.5"/>
      <rect x="125" y="130" width="150" height="116" rx="10" fill="#1e293b"/>
      <rect x="115" y="106" width="170" height="30" rx="6" fill="#334155"/>
      <rect x="188" y="106" width="24" height="140" fill="${accent}"/>
      <rect x="125" y="176" width="150" height="20" fill="${accent}"/>
      <path d="M200 106 C175 68 145 78 165 106 Z" fill="${accent}"/>
      <path d="M200 106 C225 68 255 78 235 106 Z" fill="${accent}"/>
      <circle cx="105" cy="92" r="6" fill="${accent}" opacity="0.6"/>
      <circle cx="295" cy="88" r="8" fill="#6366f1" opacity="0.5"/>
      <circle cx="288" cy="238" r="5" fill="${accent}" opacity="0.5"/>
    </svg>`,
  };
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgs[type] || svgs.gift)}`;
};

const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Classic Cotton Custom T-Shirt',
    category: 'Custom T-Shirts',
    price: 499,
    description: '100% combed bio-washed cotton tee with vibrant DTF/sublimation printing. Upload your design or add custom text.',
    image: generateProductArtwork('tshirt', '#e0e7ff', '#c7d2fe', '#f97316'),
    customizable: true,
    options: {
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Midnight Black', 'Crisp White', 'Navy Blue', 'Heather Grey'],
    },
  },
  {
    id: 'prod-2',
    name: 'Ceramic Magic Coffee Mug',
    category: 'Mugs & Cups',
    price: 299,
    description: 'Heat-reactive matte black ceramic mug that reveals your photo and custom message when filled with hot coffee or tea.',
    image: generateProductArtwork('mug', '#fef3c7', '#fde68a', '#f97316'),
    customizable: true,
    options: {
      colors: ['Magic Matte Black', 'Classic Gloss White'],
    },
  },
  {
    id: 'prod-3',
    name: 'Insulated Steel Water Bottle',
    category: 'Bottles & Pens',
    price: 599,
    description: 'Double-wall vacuum insulated 750ml bottle. Precision laser-engraved with your name, initials, or company logo.',
    image: generateProductArtwork('bottle', '#dbeafe', '#bfdbfe', '#38bdf8'),
    customizable: true,
    options: {
      colors: ['Matte Black', 'Slate Navy', 'Forest Green'],
    },
  },
  {
    id: 'prod-4',
    name: 'Executive Metal Pen & Diary Set',
    category: 'Bottles & Pens',
    price: 449,
    description: 'Premium leatherette A5 ruled diary paired with a weighted metal ball pen. Ideal for corporate gifting & personal names.',
    image: generateProductArtwork('pendiary', '#f1f5f9', '#e2e8f0', '#f59e0b'),
    customizable: true,
    options: {
      colors: ['Charcoal Black', 'Royal Navy', 'Tan Brown'],
    },
  },
  {
    id: 'prod-5',
    name: 'Wooden Memories Photo Frame',
    category: 'Photo Frames',
    price: 399,
    description: 'Handcrafted matte wooden frame with UV-protected acrylic front. Includes high-resolution photo print & custom caption.',
    image: generateProductArtwork('frame', '#ede9fe', '#ddd6fe', '#8b5cf6'),
    customizable: true,
    options: {
      sizes: ['6×8 inch', '8×10 inch', '10×12 inch'],
    },
  },
  {
    id: 'prod-6',
    name: 'Surprise Birthday Gift Hamper',
    category: 'Gifts',
    price: 899,
    description: 'Curated ready-to-gift box containing a scented candle, gourmet chocolates, greeting card, and keepsake keychain.',
    image: generateProductArtwork('gift', '#ffe4e6', '#fecdd3', '#f43f5e'),
    customizable: false,
    options: {},
  },
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-1001',
    customerName: 'Aarav Sharma',
    phone: '9876501234',
    address: 'Plot 42, Jubilee Hills, Hyderabad',
    items: [
      {
        productId: 'prod-1',
        name: 'Classic Cotton Custom T-Shirt',
        price: 499,
        quantity: 2,
        selectedSize: 'L',
        selectedColor: 'Midnight Black',
        customText: 'Code. Sleep. Repeat.',
        customImage: null,
        image: generateProductArtwork('tshirt', '#e0e7ff', '#c7d2fe', '#f97316'),
      },
    ],
    total: 998,
    paymentMethod: 'Online (UPI)',
    paymentStatus: 'Paid (Online)',
    status: 'In Design / Printing',
    createdAt: new Date(Date.now() - 86400000 * 1.5).toISOString(),
  },
  {
    id: 'ORD-1002',
    customerName: 'Priya Nair',
    phone: '9123456780',
    address: 'Flat 304, MVP Colony, Visakhapatnam',
    items: [
      {
        productId: 'prod-2',
        name: 'Ceramic Magic Coffee Mug',
        price: 299,
        quantity: 1,
        selectedColor: 'Magic Matte Black',
        customText: 'Happy Birthday Di!',
        customImage: null,
        image: generateProductArtwork('mug', '#fef3c7', '#fde68a', '#f97316'),
      },
    ],
    total: 299,
    paymentMethod: 'Pay After Support',
    paymentStatus: 'Pay After Support',
    status: 'Order Placed',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
];

// Utility helpers
const formatCurrency = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;
const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================

export default function App() {
  // Portal Switcher State: 'customer' | 'owner'
  const [activePortal, setActivePortal] = useState('customer');

  // Shared Persistent State (synced with localStorage)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.warn('Could not save products to localStorage:', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.warn('Could not save orders to localStorage:', e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (e) {
      console.warn('Could not save cart to localStorage:', e);
    }
  }, [cart]);

  // Toast Notification System
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3200);
  };

  // Customer Portal Navigation & UI State
  const [customerView, setCustomerView] = useState('shop'); // 'shop' | 'track' | 'support'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [lastPlacedOrder, setLastPlacedOrder] = useState(null);

  // Lightbox for viewing uploaded images
  const [previewImageModal, setPreviewImageModal] = useState(null);
  const [showPoliciesModal, setShowPoliciesModal] = useState(false);

  // Owner Portal Auth & Navigation State
  const [ownerAuth, setOwnerAuth] = useState(null); // { role: 'Owner' | 'Staff', pin: string } | null
  const [ownerTab, setOwnerTab] = useState('orders'); // 'orders' | 'menu'

  // Add item to cart
  const handleAddToCart = (item) => {
    setCart((prev) => [...prev, { ...item, cartItemId: `ci-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` }]);
    setSelectedProduct(null);
    showToast(`Added "${item.name}" to your cart!`);
  };

  const handleRemoveFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    showToast('Item removed from cart', 'info');
  };

  const handleUpdateCartQty = (cartItemId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.cartItemId === cartItemId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item))
    );
  };

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  // Create Order
  const handlePlaceOrder = (orderDetails) => {
    const nextNum = 1001 + orders.length;
    const newOrder = {
      id: `ORD-${nextNum}`,
      ...orderDetails,
      items: cart.map(({ cartItemId, ...rest }) => rest),
      total: cartTotal,
      status: 'Order Placed',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setLastPlacedOrder(newOrder);
    showToast(`Order ${newOrder.id} placed successfully!`);
    return newOrder;
  };

  // Cancel Order (Customer)
  const handleCancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: 'Cancelled',
              paymentStatus: order.paymentStatus.includes('Paid')
                ? 'Refund Pending (5-10 days)'
                : 'Cancelled',
            }
          : order
      )
    );
    showToast(`Order ${orderId} has been cancelled.`, 'info');
  };

  // Owner Actions
  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order))
    );
    showToast(`Order ${orderId} updated to "${newStatus}"`);
  };

  const handleUploadDispatchPhoto = (orderId, photoDataUrl) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, dispatchPhoto: photoDataUrl } : order))
    );
    showToast(photoDataUrl ? `Dispatch photo added for ${orderId}` : `Dispatch photo removed from ${orderId}`, photoDataUrl ? 'success' : 'info');
  };

  const handleSaveProduct = (productData) => {
    if (productData.id) {
      setProducts((prev) => prev.map((p) => (p.id === productData.id ? productData : p)));
      showToast(`Updated "${productData.name}"`);
    } else {
      const newProd = {
        ...productData,
        id: `prod-${Date.now()}`,
      };
      setProducts((prev) => [newProd, ...prev]);
      showToast(`Added "${newProd.name}" to catalog!`);
    }
  };

  const handleDeleteProduct = (productId, name) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast(`Removed "${name}" from catalog`, 'info');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* ==========================================
          TOP-LEVEL PORTAL SWITCHER BAR
      ========================================== */}
      <div className="sticky top-0 z-50 bg-slate-950 text-white border-b border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-11 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-medium text-slate-300 truncate">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="hidden sm:inline">Live Synchronized Prototype</span>
            <span className="sm:hidden">Live Sync</span>
            <span className="text-slate-600 hidden md:inline">•</span>
            <span className="text-slate-400 hidden md:inline">Changes update instantly across both portals</span>
          </div>
          <div className="flex items-center bg-slate-900 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setActivePortal('customer')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                activePortal === 'customer'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Customer Storefront</span>
              <span className="sm:hidden">Store</span>
            </button>
            <button
              onClick={() => setActivePortal('owner')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                activePortal === 'owner'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Owner & Staff Portal</span>
              <span className="sm:hidden">Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* ==========================================
          ACTIVE PORTAL CONTENT
      ========================================== */}
      {activePortal === 'customer' ? (
        <CustomerStorefront
          products={products}
          orders={orders}
          cartCount={cartCount}
          customerView={customerView}
          setCustomerView={setCustomerView}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onSelectProduct={setSelectedProduct}
          onOpenCart={() => setIsCartOpen(true)}
          lastPlacedOrder={lastPlacedOrder}
          setLastPlacedOrder={setLastPlacedOrder}
          onPreviewImage={setPreviewImageModal}
          onCancelOrder={handleCancelOrder}
          onOpenPolicies={() => setShowPoliciesModal(true)}
        />
      ) : (
        <OwnerAdminPortal
          auth={ownerAuth}
          onLogin={(role, pin) => {
            setOwnerAuth({ role, pin });
            showToast(`Signed in as ${role}`);
          }}
          onLogout={() => {
            setOwnerAuth(null);
            showToast('Logged out of Admin Portal', 'info');
          }}
          activeTab={ownerTab}
          setActiveTab={setOwnerTab}
          orders={orders}
          products={products}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onUploadDispatchPhoto={handleUploadDispatchPhoto}
          onSaveProduct={handleSaveProduct}
          onDeleteProduct={handleDeleteProduct}
          onPreviewImage={setPreviewImageModal}
        />
      )}

      {/* ==========================================
          MODALS & DRAWERS
      ========================================== */}
      {selectedProduct && (
        <ProductCustomizeModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {isCartOpen && (
        <CartDrawer
          cart={cart}
          total={cartTotal}
          onClose={() => setIsCartOpen(false)}
          onRemove={handleRemoveFromCart}
          onUpdateQty={handleUpdateCartQty}
          onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
          onPreviewImage={setPreviewImageModal}
        />
      )}

      {isCheckoutOpen && (
        <CheckoutModal
          cart={cart}
          total={cartTotal}
          onClose={() => setIsCheckoutOpen(false)}
          onPlaceOrder={handlePlaceOrder}
          onGoToSupport={() => {
            setIsCheckoutOpen(false);
            setCustomerView('support');
          }}
          onOpenPolicies={() => setShowPoliciesModal(true)}
        />
      )}

      {previewImageModal && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewImageModal(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <span className="text-sm font-semibold text-slate-800">{previewImageModal.title || 'Image Preview'}</span>
              <button
                onClick={() => setPreviewImageModal(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-slate-50 flex items-center justify-center max-h-[75vh] overflow-auto">
              <img
                src={previewImageModal.src}
                alt="Preview"
                className="max-h-[65vh] w-auto rounded-lg shadow-sm object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {showPoliciesModal && (
        <PoliciesModal onClose={() => setShowPoliciesModal(false)} />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[110] animate-bounce-in">
          <div
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium ${
              toast.type === 'info'
                ? 'bg-slate-900 text-white border-slate-700'
                : 'bg-emerald-600 text-white border-emerald-500'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 1. CUSTOMER STOREFRONT COMPONENT
// ==========================================

function CustomerStorefront({
  products,
  orders,
  cartCount,
  customerView,
  setCustomerView,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onSelectProduct,
  onOpenCart,
  lastPlacedOrder,
  setLastPlacedOrder,
  onPreviewImage,
  onCancelOrder,
  onOpenPolicies,
}) {
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)]">
      {/* E-Commerce Header */}
      <header className="sticky top-11 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Logo */}
          <button
            onClick={() => {
              setCustomerView('shop');
              setLastPlacedOrder(null);
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <img
              src={BUSINESS_INFO.logo}
              alt="PRATEEK Logo"
              className="w-11 h-11 rounded-full object-contain bg-white border border-slate-200 shadow-sm group-hover:scale-105 transition-transform"
            />
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                {BUSINESS_INFO.name}
              </h1>
              <p className="text-[11px] font-medium text-slate-500 mt-0.5">{BUSINESS_INFO.tagline}</p>
            </div>
          </button>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (customerView !== 'shop') setCustomerView('shop');
              }}
              placeholder="Search t-shirts, mugs, bottles, frames..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 border border-transparent focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Nav Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCustomerView('track')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                customerView === 'track'
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">Track Order</span>
            </button>
            <button
              onClick={() => setCustomerView('support')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                customerView === 'support'
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Support</span>
            </button>
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-200 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {customerView === 'shop' && (
          <div className="md:hidden px-4 pb-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search custom gifts & prints..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 border border-transparent focus:bg-white focus:border-indigo-400 text-sm outline-none"
              />
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Order Confirmation Banner */}
        {lastPlacedOrder && customerView === 'shop' && (
          <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-emerald-950 text-base">
                  Order Confirmed! Your Order ID is <span className="font-mono bg-emerald-200/70 px-2 py-0.5 rounded">{lastPlacedOrder.id}</span>
                </h3>
                <p className="text-sm text-emerald-800 mt-0.5">
                  Payment Status: <strong>{lastPlacedOrder.paymentStatus}</strong> • Total: <strong>{formatCurrency(lastPlacedOrder.total)}</strong>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  setCustomerView('track');
                  setLastPlacedOrder(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
              >
                Track Order Live
              </button>
              <button
                onClick={() => setLastPlacedOrder(null)}
                className="p-2 rounded-xl text-emerald-700 hover:bg-emerald-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {customerView === 'shop' && (
          <>
            {/* Hero Banner */}
            <div className="mb-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 sm:p-10 relative overflow-hidden shadow-lg">
              <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-amber-400/20 blur-3xl"></div>
              <div className="absolute right-10 bottom-0 w-48 h-48 rounded-full bg-indigo-400/20 blur-2xl"></div>
              <div className="relative z-10 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-amber-300 text-xs font-bold mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Print Your Ideas on Anything
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Rubber Stamps, ID Cards & Custom Printing.
                </h2>
                <p className="text-indigo-100 text-sm sm:text-base mt-3 leading-relaxed">
                  Upload your logo or text for custom rubber stamps, office ID cards, t-shirts, mugs & gifts — right in Madhapur, Hyderabad.
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-6">
                  <button
                    onClick={() => {
                      const el = document.getElementById('catalog-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-all shadow-md cursor-pointer"
                  >
                    Start Customizing
                  </button>
                  <button
                    onClick={() => setCustomerView('support')}
                    className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm backdrop-blur-sm border border-white/20 transition-all cursor-pointer"
                  >
                    Pay After Support Chat
                  </button>
                </div>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div id="catalog-section" className="mb-6 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-700'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-slate-800">No items found</h3>
                <p className="text-sm text-slate-500 mt-1">Try adjusting your search or selecting a different category.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => onSelectProduct(product)}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-indigo-200 transition-all duration-300 cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[5/4] bg-slate-100 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-slate-700 text-[11px] font-bold shadow-xs">
                          {product.category}
                        </span>
                        {product.customizable ? (
                          <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[11px] font-extrabold shadow-xs flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            Customizable
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-rose-500 text-white text-[11px] font-bold shadow-xs">
                            Ready Gift
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 flex-1 leading-relaxed">
                        {product.description}
                      </p>
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-lg font-extrabold text-slate-900">{formatCurrency(product.price)}</span>
                          <span className="text-[11px] text-slate-400 ml-1">incl. print</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                          {product.customizable ? 'Customize & Buy' : 'View & Buy'}
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {customerView === 'track' && (
          <OrderTrackerView orders={orders} onPreviewImage={onPreviewImage} onCancelOrder={onCancelOrder} />
        )}

        {customerView === 'support' && (
          <GatedSupportView onBackToShop={() => setCustomerView('shop')} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-slate-500">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <img src={BUSINESS_INFO.logo} alt="PRATEEK" className="w-7 h-7 rounded-full border border-slate-200 object-contain" />
              <span className="font-extrabold text-slate-900 text-sm">{BUSINESS_INFO.name} — {BUSINESS_INFO.tagline}</span>
            </div>
            <p className="leading-relaxed text-slate-600">{BUSINESS_INFO.address}</p>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 font-bold hover:underline"
            >
              Open in Google Maps
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => setCustomerView('track')} className="hover:text-indigo-600 font-medium cursor-pointer">
              Track Order
            </button>
            <button onClick={() => setCustomerView('support')} className="hover:text-indigo-600 font-medium cursor-pointer">
              Support & Callback
            </button>
            <button onClick={onOpenPolicies} className="hover:text-indigo-600 font-medium cursor-pointer">
              Terms & Refund Policy
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// ORDER TRACKER VIEW
// ==========================================

function OrderTrackerView({ orders, onPreviewImage, onCancelOrder }) {
  const [query, setQuery] = useState('');

  const filteredOrders = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const qDigits = q.replace(/\D/g, '');
    return orders.filter((o) => {
      const idMatch = o.id.toLowerCase() === q;
      const phoneDigits = o.phone.replace(/\D/g, '');
      const phoneMatch =
        o.phone.toLowerCase() === q ||
        (qDigits.length === 10 && phoneDigits.endsWith(qDigits));
      return idMatch || phoneMatch;
    });
  }, [orders, query]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-slate-900">Track Your Order</h2>
        <p className="text-sm text-slate-500 mt-1">
          Enter your Order ID (e.g. <span className="font-mono font-semibold text-slate-700">ORD-1001</span>) or Phone Number to see live printing progress.
        </p>
      </div>

      <div className="relative mb-6">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter Order ID (e.g. ORD-1001) or 10-digit phone number..."
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-slate-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 text-sm outline-none shadow-xs"
        />
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <Package className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-800">No matching orders found</h3>
          <p className="text-sm text-slate-500 mt-1">Check the Order ID or place a new order from the catalog.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredOrders.map((order) => {
            const currentIdx = ORDER_STATUSES.findIndex((s) => s.id === order.status);
            return (
              <div key={order.id} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-base font-extrabold text-indigo-700">{order.id}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          order.paymentStatus.includes('Paid')
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Placed by <strong>{order.customerName}</strong> • {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1.5">
                    <div>
                      <span className="text-lg font-extrabold text-slate-900">{formatCurrency(order.total)}</span>
                      <p className="text-[11px] text-slate-500">{order.items.length} item(s)</p>
                    </div>
                    {order.status === 'Order Placed' && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to cancel order ${order.id}?`)) {
                            onCancelOrder(order.id);
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        Cancel Order
                      </button>
                    )}
                    {order.status === 'Cancelled' && (
                      <span className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 text-[11px] font-bold">
                        Order Cancelled
                      </span>
                    )}
                  </div>
                </div>

                {/* Live Progress Bar */}
                <div className="py-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Live Status</span>
                    <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                      {order.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                    {ORDER_STATUSES.filter((s) => s.id !== 'Cancelled').map((step, idx) => {
                      const StepIcon = step.icon;
                      const isDone = idx <= currentIdx;
                      const isCurrent = idx === currentIdx;
                      return (
                        <div key={step.id} className="flex flex-col items-center text-center">
                          <div
                            className={`w-full h-1.5 rounded-full mb-2.5 transition-all ${
                              isDone ? 'bg-indigo-600' : 'bg-slate-200'
                            }`}
                          />
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center mb-1.5 transition-all ${
                              isCurrent
                                ? 'bg-indigo-600 text-white ring-4 ring-indigo-100'
                                : isDone
                                ? 'bg-indigo-100 text-indigo-700'
                                : 'bg-slate-100 text-slate-400'
                            }`}
                          >
                            <StepIcon className="w-4 h-4" />
                          </div>
                          <span
                            className={`text-[10px] leading-tight font-semibold hidden sm:block ${
                              isDone ? 'text-slate-900' : 'text-slate-400'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Ready to Dispatch Photo Preview (Customer View) */}
                {order.dispatchPhoto && (
                  <div className="mb-4 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={order.dispatchPhoto}
                        alt="Finished product preview"
                        onClick={() =>
                          onPreviewImage({
                            src: order.dispatchPhoto,
                            title: `${order.id} — Your Product Before Dispatch`,
                          })
                        }
                        className="w-16 h-16 rounded-lg object-cover border border-blue-300 cursor-pointer hover:opacity-90 shrink-0"
                      />
                      <div>
                        <p className="text-xs font-bold text-blue-950">Finished Product Preview</p>
                        <p className="text-[11px] text-blue-700 mt-0.5">
                          Uploaded by PRATEEK PRINTERS before dispatch. Tap the photo to enlarge.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onPreviewImage({
                          src: order.dispatchPhoto,
                          title: `${order.id} — Your Product Before Dispatch`,
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-blue-700 text-xs font-bold hover:bg-blue-100 cursor-pointer shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View
                    </button>
                  </div>
                )}

                {/* Ordered Items Summary */}
                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-xl">
                      <img
                        src={item.customImage || item.image}
                        alt={item.name}
                        onClick={() =>
                          item.customImage &&
                          onPreviewImage({ src: item.customImage, title: `Custom Reference — ${item.name}` })
                        }
                        className={`w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0 ${
                          item.customImage ? 'cursor-pointer hover:opacity-80' : ''
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-800 truncate">
                          {item.quantity}× {item.name}
                        </p>
                        <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-slate-500 mt-0.5">
                          {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                          {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                          {item.customText && <span className="text-indigo-700 font-medium">Text: "{item.customText}"</span>}
                          {item.customImage && <span className="text-amber-700 font-medium">• Custom Photo Attached</span>}
                        </div>
                      </div>
                      <span className="text-xs font-bold text-slate-700 shrink-0">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ==========================================
// GATED SUPPORT SECTION
// ==========================================

function GatedSupportView({ onBackToShop }) {
  const [step, setStep] = useState(1); // 1: Questions, 2: Revealed Contact
  const [answers, setAnswers] = useState({
    topic: '',
    orderType: '',
    callbackTime: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!answers.topic || !answers.orderType || !answers.callbackTime) {
      setError('Please answer all 3 quick questions to unlock our direct support number.');
      return;
    }
    setError('');
    setStep(2);
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="text-center mb-6">
        <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto mb-3">
          <MessageSquare className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900">Support & Order Help</h2>
        <p className="text-sm text-slate-500 mt-1">
          Want to confirm your custom design or pay after talking to us? Answer 3 quick questions to reveal our direct phone & WhatsApp number.
        </p>
      </div>

      {step === 1 ? (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-2">
              1. What do you need help with?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {['Custom Design Check', 'Pay After Talking', 'Bulk / Corporate Order', 'Order Status / Delivery'].map((opt) => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => setAnswers((a) => ({ ...a, topic: opt }))}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border text-left transition-all cursor-pointer ${
                    answers.topic === opt
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-2">
              2. Is this for an existing order or a new custom design?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['Existing Order', 'New Custom Design'].map((opt) => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => setAnswers((a) => ({ ...a, orderType: opt }))}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${
                    answers.orderType === opt
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-2">
              3. Preferred callback time?
            </label>
            <select
              value={answers.callbackTime}
              onChange={(e) => setAnswers((a) => ({ ...a, callbackTime: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-400 text-sm outline-none"
            >
              <option value="">Select a time slot...</option>
              <option value="Right now (ASAP)">Right now (ASAP)</option>
              <option value="Morning (10 AM - 1 PM)">Morning (10 AM - 1 PM)</option>
              <option value="Afternoon (1 PM - 5 PM)">Afternoon (1 PM - 5 PM)</option>
              <option value="Evening (5 PM - 8 PM)">Evening (5 PM - 8 PM)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-100 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Unlock Support Phone Number
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      ) : (
        <div className="bg-white rounded-2xl border border-emerald-200 p-6 shadow-sm text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">Support Verified!</h3>
            <p className="text-xs text-slate-500 mt-1">
              Got it: <strong>{answers.topic}</strong> ({answers.orderType}) • Callback: <strong>{answers.callbackTime}</strong>
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-center gap-2 text-lg font-extrabold text-indigo-700">
              <Phone className="w-5 h-5" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-600">
              <Mail className="w-4 h-4" />
              <span>support@prateekprinters.in</span>
            </div>
            <p className="text-xs text-slate-500 pt-1">
              Available Mon–Sat, 10:00 AM to 8:00 PM IST. Call or WhatsApp us to finalize your design and pay after confirmation!
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
            >
              Change Answers
            </button>
            <button
              onClick={onBackToShop}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
            >
              Back to Storefront
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// PRODUCT CUSTOMIZATION MODAL
// ==========================================

function ProductCustomizeModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [customText, setCustomText] = useState('');
  const [customImage, setCustomImage] = useState(null);
  const [selectedSize, setSelectedSize] = useState(product.options?.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.options?.colors?.[0] || '');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      setCustomImage(evt.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = () => {
    onAddToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      selectedSize: selectedSize || undefined,
      selectedColor: selectedColor || undefined,
      customText: product.customizable ? customText.trim() : '',
      customImage: product.customizable ? customImage : null,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm overflow-y-auto flex items-start sm:items-center justify-center p-4 py-8"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Product Preview */}
        <div className="bg-slate-100 p-6 flex flex-col items-center justify-center relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-w-[300px] aspect-[5/4] object-cover rounded-2xl shadow-md"
          />
          {customImage && (
            <div className="mt-4 bg-white p-2 rounded-xl border border-indigo-200 shadow-sm flex items-center gap-3 w-full max-w-[300px]">
              <img src={customImage} alt="Uploaded design" className="w-12 h-12 rounded-lg object-cover border" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-800 truncate">Your Uploaded Design</p>
                <p className="text-[11px] text-emerald-600 font-medium">Ready for printing</p>
              </div>
              <button
                onClick={() => setCustomImage(null)}
                className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Customization Form */}
        <div className="p-6 flex flex-col overflow-y-auto">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">{product.category}</span>
              <h3 className="text-xl font-extrabold text-slate-900 leading-tight mt-0.5">{product.name}</h3>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed mb-4">{product.description}</p>
          <div className="text-2xl font-extrabold text-slate-900 mb-5">{formatCurrency(product.price)}</div>

          <div className="space-y-4 flex-1">
            {/* Sizes */}
            {product.options?.sizes?.length > 0 && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Select Size</label>
                <div className="flex flex-wrap gap-2">
                  {product.options.sizes.map((size) => (
                    <button
                      type="button"
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.options?.colors?.length > 0 && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Select Color</label>
                <div className="flex flex-wrap gap-2">
                  {product.options.colors.map((color) => (
                    <button
                      type="button"
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        selectedColor === color
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customization Fields */}
            {product.customizable && (
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
                    <Type className="w-3.5 h-3.5 text-indigo-600" />
                    Custom Text / Name / Quote (Optional)
                  </label>
                  <input
                    type="text"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="e.g., Happy Birthday Rahul, or your name..."
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-400 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
                    Upload Reference Image / Logo (Optional)
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-2.5 px-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-indigo-400 bg-slate-50 hover:bg-indigo-50/40 text-xs font-semibold text-slate-600 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-indigo-600" />
                    {customImage ? 'Change Reference Image' : 'Click to upload from device'}
                  </button>
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-bold text-slate-700">Quantity</span>
              <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 rounded-lg bg-white shadow-xs flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 text-center text-sm font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-7 h-7 rounded-lg bg-white shadow-xs flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className="mt-6 w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-200 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart — {formatCurrency(product.price * quantity)}
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CART SLIDE-OVER DRAWER
// ==========================================

function CartDrawer({ cart, total, onClose, onRemove, onUpdateQty, onCheckout, onPreviewImage }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex justify-end" onClick={onClose}>
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-slate-900">Your Cart</h3>
            <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-12 h-12 text-slate-200 mb-3" />
              <p className="font-bold text-slate-800">Your cart is empty</p>
              <p className="text-xs text-slate-500 mt-1">Browse our catalog to customize a t-shirt, mug, or gift.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.cartItemId} className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex gap-3">
                <img
                  src={item.customImage || item.image}
                  alt={item.name}
                  onClick={() =>
                    item.customImage &&
                    onPreviewImage({ src: item.customImage, title: `Reference Image — ${item.name}` })
                  }
                  className={`w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0 ${
                    item.customImage ? 'cursor-pointer' : ''
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-900 leading-snug">{item.name}</h4>
                    <button
                      onClick={() => onRemove(item.cartItemId)}
                      className="text-slate-400 hover:text-rose-500 p-0.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-slate-500 mt-1">
                    {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                    {item.selectedColor && <span>• {item.selectedColor}</span>}
                  </div>
                  {item.customText && (
                    <p className="text-[11px] font-medium text-indigo-700 mt-1 truncate">
                      Text: "{item.customText}"
                    </p>
                  )}
                  {item.customImage && (
                    <span className="inline-block text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded mt-1">
                      Photo Attached
                    </span>
                  )}
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-0.5">
                      <button
                        onClick={() => onUpdateQty(item.cartItemId, -1)}
                        className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.cartItemId, 1)}
                        className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-extrabold text-slate-900">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 font-medium">Subtotal</span>
              <span className="text-lg font-extrabold text-slate-900">{formatCurrency(total)}</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-200 transition-all cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// CHECKOUT & DUMMY PAYMENT MODAL
// ==========================================

function CheckoutModal({ cart, total, onClose, onPlaceOrder, onGoToSupport, onOpenPolicies }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentChoice, setPaymentChoice] = useState('online'); // 'online' | 'support'
  const [onlineMethod, setOnlineMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Please fill in your name, phone number, and delivery address.');
      return;
    }
    if (phone.length !== 10) {
      setError('Please enter a complete 10-digit mobile number.');
      return;
    }
    if (!acceptedTerms) {
      setError('Please accept the Terms & Conditions and Refund Policy to place your order.');
      return;
    }
    setError('');

    const fullPhone = `+91${phone.trim()}`;

    if (paymentChoice === 'online') {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        onPlaceOrder({
          customerName: name.trim(),
          phone: fullPhone,
          address: address.trim(),
          paymentMethod: `Online (${onlineMethod})`,
          paymentStatus: 'Paid (Online)',
        });
      }, 1500);
    } else {
      onPlaceOrder({
        customerName: name.trim(),
        phone: fullPhone,
        address: address.trim(),
        paymentMethod: 'Pay After Support',
        paymentStatus: 'Pay After Support',
      });
      onGoToSupport();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-slate-900">Checkout</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          {/* Customer Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Delivery Details</h4>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-400 text-sm outline-none"
            />
            <div>
                      <div className="flex items-center w-full rounded-xl bg-slate-50 border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500">
                        <span className="px-3.5 py-2.5 bg-slate-100 text-slate-600 font-semibold border-r border-slate-200 select-none">
                          +91
                        </span>
                        <input
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                          placeholder="Mobile Number (e.g., 9876543210)"
                          className="w-full px-3.5 py-2.5 bg-transparent outline-none text-slate-800"
                        />
                      </div>
                      {phone.length > 0 && phone.length < 10 && (
                        <p className="text-xs text-red-500 mt-1">
                          Please enter a complete 10-digit phone number.
                        </p>
                      )}
                    </div>
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Complete Delivery Address"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-400 text-sm outline-none resize-none"
            />
          </div>

          {/* Payment Options */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Payment Method</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentChoice('online')}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  paymentChoice === 'online'
                    ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-100'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <CreditCard className={`w-4 h-4 ${paymentChoice === 'online' ? 'text-indigo-600' : 'text-slate-500'}`} />
                  {paymentChoice === 'online' && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                </div>
                <p className="text-xs font-bold text-slate-900">Pay Online Now</p>
                <p className="text-[11px] text-slate-500">Dummy UPI / Card payment</p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentChoice('support')}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  paymentChoice === 'support'
                    ? 'border-amber-500 bg-amber-50/70 ring-2 ring-amber-100'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Phone className={`w-4 h-4 ${paymentChoice === 'support' ? 'text-amber-600' : 'text-slate-500'}`} />
                  {paymentChoice === 'support' && <CheckCircle2 className="w-4 h-4 text-amber-600" />}
                </div>
                <p className="text-xs font-bold text-slate-900">Pay After Support</p>
                <p className="text-[11px] text-slate-500">Chat with us before paying</p>
              </button>
            </div>

            {paymentChoice === 'online' && (
              <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 space-y-2.5">
                <span className="text-[11px] font-bold text-slate-600 block">Select Demo Payment Mode:</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'UPI', label: 'UPI', icon: Smartphone },
                    { id: 'Card', label: 'Card', icon: CreditCard },
                    { id: 'Netbanking', label: 'Bank', icon: Building2 },
                  ].map((m) => {
                    const Icon = m.icon;
                    return (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => setOnlineMethod(m.id)}
                        className={`flex flex-col items-center gap-1 py-2 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                          onlineMethod === m.id
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Terms & Conditions Checkbox */}
          <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs text-slate-600 leading-relaxed">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 shrink-0"
            />
            <span>
              I have read all the{' '}
              <button
                type="button"
                onClick={onOpenPolicies}
                className="text-indigo-600 font-bold hover:underline cursor-pointer"
              >
                Terms & Conditions and Refund Policy
              </button>{' '}
              of this website and I accept them.
            </span>
          </label>

          <button
            type="submit"
            disabled={isProcessing}
            className={`w-full py-3.5 rounded-xl font-bold text-sm text-white shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 ${
              paymentChoice === 'online'
                ? 'bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400'
                : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
            }`}
          >
            {isProcessing ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Processing Demo Payment...
              </>
            ) : paymentChoice === 'online' ? (
              `Pay ${formatCurrency(total)} Now`
            ) : (
              `Place Order & Go to Support (${formatCurrency(total)})`
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// 2. OWNER & STAFF ADMIN PORTAL
// ==========================================

function OwnerAdminPortal({
  auth,
  onLogin,
  onLogout,
  activeTab,
  setActiveTab,
  orders,
  products,
  onUpdateOrderStatus,
  onUploadDispatchPhoto,
  onSaveProduct,
  onDeleteProduct,
  onPreviewImage,
}) {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Login Gate
  if (!auth) {
    const handlePinSubmit = (e) => {
      e.preventDefault();
      if (pinInput === '1234') {
        onLogin('Owner', pinInput);
      } else if (pinInput === '5678') {
        onLogin('Staff', pinInput);
      } else {
        setPinError('Invalid PIN. Try 1234 (Owner) or 5678 (Staff).');
      }
    };

    return (
      <div className="min-h-[calc(100vh-44px)] flex items-center justify-center p-4 bg-slate-100">
        <div className="max-w-sm w-full bg-white rounded-3xl border border-slate-200 shadow-xl p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Admin Portal Access</h2>
          <p className="text-xs text-slate-500 mt-1 mb-6">
            Restricted to authorized PRATEEK PRINTERS owners & staff members.
          </p>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <input
              type="password"
              maxLength={4}
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value.replace(/\D/g, ''));
                setPinError('');
              }}
              placeholder="Enter 4-digit PIN"
              className="w-full text-center tracking-[0.5em] text-2xl font-extrabold py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-100 outline-none"
            />
            {pinError && <p className="text-xs font-semibold text-rose-600">{pinError}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-all cursor-pointer"
            >
              Unlock Portal
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 text-left bg-slate-50 rounded-xl p-3 text-xs text-slate-600 space-y-1">
            <p className="font-bold text-slate-800 mb-1">Demo Credentials:</p>
            <p>• Owner PIN: <span className="font-mono font-bold bg-white px-1.5 py-0.5 rounded border">1234</span></p>
            <p>• Staff PIN: <span className="font-mono font-bold bg-white px-1.5 py-0.5 rounded border">5678</span></p>
          </div>
        </div>
      </div>
    );
  }

  // KPI Metrics
  const paidRevenue = orders
    .filter((o) => o.paymentStatus.includes('Paid'))
    .reduce((sum, o) => sum + o.total, 0);
  const pendingOrdersCount = orders.filter((o) => o.status !== 'Completed').length;

  return (
    <div className="min-h-[calc(100vh-44px)] bg-slate-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900 leading-none">PRATEEK PRINTERS Admin</h1>
              <p className="text-xs text-slate-500 mt-1">
                Logged in as <span className="font-bold text-indigo-600">{auth.role}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Orders ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'menu'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Menu Manager ({products.length})
            </button>
            <button
              onClick={onLogout}
              className="ml-2 p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
              <Package className="w-4 h-4 text-indigo-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{orders.length}</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">Paid Revenue</span>
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700">{formatCurrency(paidRevenue)}</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">Pending Orders</span>
              <Clock className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-amber-600">{pendingOrdersCount}</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">Menu Items</span>
              <Layers className="w-4 h-4 text-violet-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{products.length}</p>
          </div>
        </div>

        {/* Active Tab Content */}
        {activeTab === 'orders' ? (
          <OrdersManagementTab
            orders={orders}
            onUpdateStatus={onUpdateOrderStatus}
            onUploadDispatchPhoto={onUploadDispatchPhoto}
            onPreviewImage={onPreviewImage}
          />
        ) : (
          <MenuManagerTab
            products={products}
            onSaveProduct={onSaveProduct}
            onDeleteProduct={onDeleteProduct}
          />
        )}
      </main>
    </div>
  );
}

// ==========================================
// ADMIN: ORDERS MANAGEMENT TAB
// ==========================================

function OrdersManagementTab({ orders, onUpdateStatus, onUploadDispatchPhoto, onPreviewImage }) {
  const handleDispatchFile = (orderId, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      onUploadDispatchPhoto(orderId, evt.target.result);
    };
    reader.readAsDataURL(file);
  };
  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
        <Package className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <h3 className="font-bold text-slate-800">No orders yet</h3>
        <p className="text-xs text-slate-500 mt-1">Orders placed on the Customer Storefront will appear here immediately.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-slate-900">Orders Management</h2>
        <span className="text-xs text-slate-500">Status updates sync live to Customer Tracker</span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-base font-extrabold text-slate-900">{order.id}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      order.paymentStatus.includes('Paid')
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {order.paymentStatus}
                  </span>
                  <span className="text-xs text-slate-400">• {formatDate(order.createdAt)}</span>
                </div>
                <p className="text-sm font-semibold text-slate-700 mt-1">
                  {order.customerName} <span className="text-slate-400 font-normal">• {order.phone}</span>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{order.address}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="text-right mr-2">
                  <span className="text-xs text-slate-400 block">Order Total</span>
                  <span className="text-lg font-extrabold text-slate-900">{formatCurrency(order.total)}</span>
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Update Order Status
                  </label>
                  <select
                    value={order.status}
                    onChange={(e) => onUpdateStatus(order.id, e.target.value)}
                    className="px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer"
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Optional Dispatch Photo Upload (Ready / Out for Delivery) */}
            {(order.status === 'Ready / Out for Delivery' || order.dispatchPhoto) && (
              <div className="mt-4 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {order.dispatchPhoto ? (
                    <img
                      src={order.dispatchPhoto}
                      alt="Finished product"
                      onClick={() =>
                        onPreviewImage({
                          src: order.dispatchPhoto,
                          title: `${order.id} — Ready to Dispatch Photo`,
                        })
                      }
                      className="w-14 h-14 rounded-lg object-cover border border-blue-300 cursor-pointer hover:opacity-90 shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-bold text-blue-950">
                      Finished Product Photo <span className="font-normal text-blue-700">(Optional)</span>
                    </p>
                    <p className="text-[11px] text-blue-700 mt-0.5">
                      {order.dispatchPhoto
                        ? 'Visible to customer on the Track Order page.'
                        : 'Upload a photo so the customer can preview it before dispatch.'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    {order.dispatchPhoto ? 'Replace Photo' : 'Upload Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleDispatchFile(order.id, e)}
                    />
                  </label>
                  {order.dispatchPhoto && (
                    <button
                      type="button"
                      onClick={() => onUploadDispatchPhoto(order.id, null)}
                      className="p-1.5 rounded-lg bg-white border border-blue-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Remove photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Order Items & Custom Designs */}
            <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-slate-50 border border-slate-100 rounded-xl p-3">
                  <img
                    src={item.customImage || item.image}
                    alt={item.name}
                    onClick={() =>
                      item.customImage &&
                      onPreviewImage({ src: item.customImage, title: `${order.id} — Uploaded Design for ${item.name}` })
                    }
                    className={`w-14 h-14 rounded-lg object-cover border border-slate-200 shrink-0 ${
                      item.customImage ? 'cursor-pointer ring-2 ring-amber-400/50' : ''
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {item.quantity}× {item.name}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {[item.selectedSize, item.selectedColor].filter(Boolean).join(' • ') || 'Standard'}
                    </p>
                    {item.customText && (
                      <p className="text-[11px] font-bold text-indigo-700 mt-1">
                        Print Text: "{item.customText}"
                      </p>
                    )}
                    {item.customImage && (
                      <button
                        onClick={() =>
                          onPreviewImage({
                            src: item.customImage,
                            title: `${order.id} — Uploaded Design for ${item.name}`,
                          })
                        }
                        className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded cursor-pointer hover:bg-amber-200"
                      >
                        <Eye className="w-3 h-3" />
                        View Reference Photo
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// ADMIN: MENU & INVENTORY MANAGER TAB
// ==========================================

function MenuManagerTab({ products, onSaveProduct, onDeleteProduct }) {
  const [editingProduct, setEditingProduct] = useState(null); // null | 'new' | product object

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">Menu & Inventory Manager</h2>
          <p className="text-xs text-slate-500">Add, edit, or delete items. Changes appear immediately in the Storefront.</p>
        </div>
        <button
          onClick={() => setEditingProduct('new')}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Item
        </button>
      </div>

      {/* Add/Edit Form */}
      {editingProduct && (
        <ProductFormCard
          initial={editingProduct === 'new' ? null : editingProduct}
          onSave={(data) => {
            onSaveProduct(data);
            setEditingProduct(null);
          }}
          onCancel={() => setEditingProduct(null)}
        />
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col shadow-xs">
            <div className="relative h-40 bg-slate-100">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-slate-700 shadow-xs">
                {product.category}
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 leading-snug">{product.name}</h3>
                <span className="text-sm font-extrabold text-indigo-700 shrink-0">
                  {formatCurrency(product.price)}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 flex-1">{product.description}</p>
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    product.customizable ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {product.customizable ? 'Customizable' : 'Ready Gift'}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setEditingProduct(product)}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-indigo-700 transition-colors cursor-pointer"
                    title="Edit"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDeleteProduct(product.id, product.name)}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-600 transition-colors cursor-pointer"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductFormCard({ initial, onSave, onCancel }) {
  const [name, setName] = useState(initial?.name || '');
  const [category, setCategory] = useState(initial?.category || 'Custom T-Shirts');
  const [price, setPrice] = useState(initial?.price || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [image, setImage] = useState(initial?.image || '');
  const [customizable, setCustomizable] = useState(initial ? initial.customizable : true);
  const fileRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => setImage(evt.target.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;
    onSave({
      ...(initial || {}),
      name: name.trim(),
      category,
      price: Number(price),
      description: description.trim() || 'High-quality personalized item from PRATEEK PRINTERS — Rubber Stamps, ID Cards & Printers.',
      image: image.trim() || generateProductArtwork('gift', '#e0e7ff', '#c7d2fe', '#6366f1'),
      customizable,
      options: initial?.options || {},
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border-2 border-indigo-200 p-5 shadow-md space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-slate-900">
          {initial ? 'Edit Menu Item' : 'Add New Menu Item'}
        </h3>
        <button type="button" onClick={onCancel} className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="sm:col-span-2">
          <label className="block text-xs font-bold text-slate-700 mb-1">Product Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Engraved Steel Keychain"
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm outline-none focus:border-indigo-400"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm outline-none focus:border-indigo-400"
          >
            {CATEGORIES.filter((c) => c !== 'All').map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Price (₹) *</label>
          <input
            type="number"
            required
            min="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="299"
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm outline-none focus:border-indigo-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short product description..."
            className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm outline-none focus:border-indigo-400"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Preview Image (URL or Upload)</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Paste image URL or upload →"
              className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm outline-none focus:border-indigo-400"
            />
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold shrink-0 cursor-pointer"
            >
              Upload
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
          <input
            type="checkbox"
            checked={customizable}
            onChange={(e) => setCustomizable(e.target.checked)}
            className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
          />
          Allow Image & Text Customization
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
          >
            {initial ? 'Save Changes' : 'Add to Menu'}
          </button>
        </div>
      </div>
    </form>
  );
}

// ==========================================
// TERMS, CANCELLATION & REFUND POLICY MODAL
// ==========================================

function PoliciesModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-[105] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-extrabold text-slate-900">Terms, Cancellation & Refund Policy</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4 overflow-y-auto text-sm text-slate-600 leading-relaxed">
          <div>
            <h4 className="font-bold text-slate-900 mb-1">1. Order Cancellations</h4>
            <p className="text-xs">Orders can only be cancelled before printing or production starts (while the status is still <strong>Order Placed</strong>). Once the design is sent for printing/engraving or the item is dispatched, cancellations are not accepted.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-1">2. No Returns on Personalized Items</h4>
            <p className="text-xs">Because custom items (names, photos, quotes) cannot be resold, they are non-returnable and non-refundable for change of mind or after production begins.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-1">3. Damaged, Defective, or Wrong Items</h4>
            <p className="text-xs">Free replacement or refund is offered only if the item arrives broken, defective, wrong product, or has a printing mistake on our side. Issues must be reported within <strong>48 hours</strong> of delivery with clear photos or an unboxing video.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-1">4. Non-Returnable Exceptions</h4>
            <p className="text-xs">Refunds or reprints are not given for spelling mistakes typed by the customer, low-resolution/blurry uploaded photos, wrong delivery addresses, or minor color variations between screens and physical prints.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-1">5. Refund Processing</h4>
            <p className="text-xs">Approved refunds are credited back to the original payment method (UPI/card/bank) within <strong>5–10 business days</strong>.</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-1">6. Artwork & Content Responsibility</h4>
            <p className="text-xs">By uploading a photo, logo, or text, you confirm you have the right to use that content (no copyright violation or offensive material).</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-1">7. Shipping & Delivery</h4>
            <p className="text-xs">Processing takes a couple of days for printing, and delivery timelines are estimates; delays by courier partners are outside our direct control.</p>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
          >
            Got it, Close
          </button>
        </div>
      </div>
    </div>
  );
}
