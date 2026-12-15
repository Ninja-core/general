import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product } from '../types/product';
import type { CartItem, CheckoutCustomerInfo, LocalOrderRecord } from '../types/cart';
import { SHOP_CONFIG } from '../config/shopConfig';
import { webpImage } from '../config/images';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedSize?: string) => void;
  removeFromCart: (productId: string, selectedSize?: string) => void;
  updateQuantity: (productId: string, quantity: number, selectedSize?: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  cartSavings: number;
  deliveryFee: number;
  orderTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  generateWhatsAppOrderUrl: (customerInfo: CheckoutCustomerInfo, orderId?: string) => string;
  recentOrders: LocalOrderRecord[];
  saveOrderRecord: (customerInfo: CheckoutCustomerInfo) => LocalOrderRecord;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'shahali_cart_v1';
const ORDERS_STORAGE_KEY = 'shahali_orders_v1';

const SEED_SAMPLE_ORDER: LocalOrderRecord = {
  orderId: 'SA-104821',
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  customerName: 'Demo Customer (Jammu)',
  phone: '9419188320',
  address: 'Gandhi Nagar, Jammu',
  pincode: '180004',
  paymentMethod: 'cod',
  items: [
    {
      id: 'attar-01',
      name: 'Pure Rose Attar – Alcohol-Free (10 ml)',
      size: '10 ml',
      quantity: 1,
      unitPrice: 199,
      image: webpImage('attar/rose-attar-10ml'),
    },
    {
      id: 'mandir-01',
      name: 'Pure Bhimseni Camphor Tablets (50 g)',
      size: '50 g',
      quantity: 2,
      unitPrice: 59,
      image: webpImage('mandir/camphor-tablets-50g.png'),
    },
  ],
  subtotal: 317,
  deliveryFee: 40,
  total: 357,
  status: 'Out for Delivery',
};

function resolveVariantPricing(product: Product, sizeLabel?: string) {
  const chosenSize = sizeLabel || product.sizes[0] || 'Standard';
  const variant = product.variants?.find(v => v.label === chosenSize);
  return {
    selectedSize: chosenSize,
    unitPrice: variant ? variant.price : product.price,
    unitMrp: variant ? variant.mrp : product.mrp,
  };
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [recentOrders, setRecentOrders] = useState<LocalOrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [SEED_SAMPLE_ORDER];
      }
      return [SEED_SAMPLE_ORDER];
    } catch {
      return [SEED_SAMPLE_ORDER];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(recentOrders));
    } catch (e) {
      console.error('Failed to save orders to localStorage', e);
    }
  }, [recentOrders]);

  const addToCart = (product: Product, quantity: number = 1, selectedSize?: string) => {
    const { selectedSize: size, unitPrice, unitMrp } = resolveVariantPricing(product, selectedSize);
    setCartItems(prev => {
      const existing = prev.find(
        item => item.product.id === product.id && item.selectedSize === size
      );
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, selectedSize: size, unitPrice, unitMrp, quantity }];
    });
  };

  const removeFromCart = (productId: string, selectedSize?: string) => {
    setCartItems(prev =>
      prev.filter(item =>
        selectedSize
          ? !(item.product.id === productId && item.selectedSize === selectedSize)
          : item.product.id !== productId
      )
    );
  };

  const updateQuantity = (productId: string, quantity: number, selectedSize?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize);
      return;
    }
    setCartItems(prev =>
      prev.map(item => {
        const match = selectedSize
          ? item.product.id === productId && item.selectedSize === selectedSize
          : item.product.id === productId;
        return match ? { ...item, quantity } : item;
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const cartSavings = cartItems.reduce((sum, item) => {
    const orig = item.unitMrp || item.unitPrice;
    return sum + Math.max(0, orig - item.unitPrice) * item.quantity;
  }, 0);

  const deliveryFee =
    cartSubtotal === 0 || cartSubtotal >= SHOP_CONFIG.delivery.freeThreshold
      ? 0
      : SHOP_CONFIG.delivery.deliveryFee;

  const orderTotal = cartSubtotal + deliveryFee;

  const saveOrderRecord = (customerInfo: CheckoutCustomerInfo): LocalOrderRecord => {
    const orderId = `SA-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: LocalOrderRecord = {
      orderId,
      createdAt: new Date().toISOString(),
      customerName: customerInfo.fullName,
      phone: customerInfo.phone,
      address: customerInfo.address,
      pincode: customerInfo.pincode,
      paymentMethod: customerInfo.paymentMethod,
      items: cartItems.map(item => ({
        id: item.product.id,
        name: item.product.name,
        size: item.selectedSize,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        image: item.product.image,
      })),
      subtotal: cartSubtotal,
      deliveryFee,
      total: orderTotal,
      status: 'Placed',
    };
    setRecentOrders(prev => [record, ...prev.slice(0, 19)]);
    return record;
  };

  const generateWhatsAppOrderUrl = (customerInfo: CheckoutCustomerInfo, orderId?: string) => {
    const paymentLabels: Record<CheckoutCustomerInfo['paymentMethod'], string> = {
      cod: 'Cash on Delivery (COD)',
      upi: `UPI (${SHOP_CONFIG.upiId})`,
      whatsapp: 'Confirm & Pay on WhatsApp',
    };

    const lines: string[] = [];
    lines.push(`✨ *NEW ORDER — ${SHOP_CONFIG.name.toUpperCase()}*`);
    if (orderId) {
      lines.push(`🧾 *Order ID:* ${orderId}`);
    }
    lines.push(`📍 *Store:* ${SHOP_CONFIG.address}, Jammu`);
    lines.push(`----------------------------------------`);
    lines.push(`👤 *Name:* ${customerInfo.fullName}`);
    lines.push(`📞 *Phone:* ${customerInfo.phone}`);
    lines.push(`🏠 *Address:* ${customerInfo.address}`);
    lines.push(`📮 *Pincode:* ${customerInfo.pincode}`);
    if (customerInfo.landmark) {
      lines.push(`🚩 *Landmark:* ${customerInfo.landmark}`);
    }
    if (customerInfo.notes) {
      lines.push(`📝 *Note:* ${customerInfo.notes}`);
    }
    lines.push(`💳 *Payment:* ${paymentLabels[customerInfo.paymentMethod]}`);
    lines.push(`----------------------------------------`);
    lines.push(`📦 *ORDERED ITEMS:*`);

    cartItems.forEach((item, index) => {
      const itemTotal = item.unitPrice * item.quantity;
      lines.push(`${index + 1}. *${item.product.name}* (${item.selectedSize})`);
      lines.push(`   Qty: ${item.quantity} × ₹${item.unitPrice} = ₹${itemTotal}`);
    });

    lines.push(`----------------------------------------`);
    lines.push(`Subtotal: ₹${cartSubtotal}`);
    lines.push(
      `Delivery: ${deliveryFee === 0 ? 'FREE (Above ₹499)' : `₹${deliveryFee}`}`
    );
    if (cartSavings > 0) {
      lines.push(`MRP Savings: ₹${cartSavings}`);
    }
    lines.push(`*GRAND TOTAL: ₹${orderTotal}*`);
    lines.push(`----------------------------------------`);
    lines.push(`Please confirm dispatch from ${SHOP_CONFIG.name}, Swankha. Thank you!`);

    return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        cartSavings,
        deliveryFee,
        orderTotal,
        isCartOpen,
        setIsCartOpen,
        generateWhatsAppOrderUrl,
        recentOrders,
        saveOrderRecord,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
