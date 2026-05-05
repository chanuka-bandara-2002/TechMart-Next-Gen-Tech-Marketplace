/* TechMart — Auth Module (Mock) */

const AUTH_KEY = 'tm_user';
const ORDERS_KEY = 'tm_orders';

const MOCK_USER = {
  id: 'usr_001',
  name: 'Alex Johnson',
  email: 'alex.johnson@email.com',
  avatar: 'https://picsum.photos/seed/user-alex/100/100',
  phone: '+1 (555) 123-4567',
  joined: '2024-01-15',
  tier: 'Gold Member',
  totalOrders: 12,
  totalSpent: 4829.50
};

const MOCK_ORDERS = [
  {
    id: 'ORD-2024-001',
    date: '2024-12-15',
    status: 'Delivered',
    statusColor: 'green',
    total: 1249.00,
    items: [
      { name: 'iPhone 15 Pro', qty: 1, price: 1199, image: 'https://picsum.photos/seed/tm001/80/80' },
      { name: 'Apple MagSafe Charger', qty: 1, price: 49, image: 'https://picsum.photos/seed/tm019/80/80' }
    ],
    tracking: 'TRK-FX-892341',
    address: '123 Tech Avenue, Silicon Valley, CA 94025'
  },
  {
    id: 'ORD-2024-002',
    date: '2024-11-28',
    status: 'Delivered',
    statusColor: 'green',
    total: 349.00,
    items: [
      { name: 'Sony WH-1000XM5', qty: 1, price: 349, image: 'https://picsum.photos/seed/tm014/80/80' }
    ],
    tracking: 'TRK-UPS-554221',
    address: '123 Tech Avenue, Silicon Valley, CA 94025'
  },
  {
    id: 'ORD-2025-003',
    date: '2025-01-05',
    status: 'Processing',
    statusColor: 'blue',
    total: 2499.00,
    items: [
      { name: 'MacBook Pro 16" M3 Max', qty: 1, price: 2499, image: 'https://picsum.photos/seed/tm007/80/80' }
    ],
    tracking: 'TRK-FDX-117823',
    address: '123 Tech Avenue, Silicon Valley, CA 94025'
  },
  {
    id: 'ORD-2025-004',
    date: '2025-01-18',
    status: 'Shipped',
    statusColor: 'orange',
    total: 418.00,
    items: [
      { name: 'AirPods Pro (3rd Gen)', qty: 1, price: 249, image: 'https://picsum.photos/seed/tm013/80/80' },
      { name: 'Anker PowerCore 26800', qty: 1, price: 69, image: 'https://picsum.photos/seed/tm017/80/80' },
      { name: 'Ugreen 12-in-1 Hub', qty: 1, price: 79, image: 'https://picsum.photos/seed/tm020/80/80' }
    ],
    tracking: 'TRK-UPS-882901',
    address: '123 Tech Avenue, Silicon Valley, CA 94025'
  }
];

function getUser() {
  try {
    const stored = localStorage.getItem(AUTH_KEY);
    if (stored) return JSON.parse(stored);
    return null;
  } catch { return null; }
}

function isLoggedIn() {
  return getUser() !== null;
}

function signIn(email, password) {
  if (!email || !password) return { success: false, message: 'Please fill all fields.' };
  const user = { ...MOCK_USER, email: email };
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  if (!localStorage.getItem(ORDERS_KEY)) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(MOCK_ORDERS));
  }
  return { success: true, user };
}

function signUp(name, email, password) {
  if (!name || !email || !password) return { success: false, message: 'Please fill all fields.' };
  if (password.length < 6) return { success: false, message: 'Password must be at least 6 characters.' };
  const user = { ...MOCK_USER, name, email, joined: new Date().toISOString().split('T')[0], totalOrders: 0, totalSpent: 0 };
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  localStorage.setItem(ORDERS_KEY, JSON.stringify([]));
  return { success: true, user };
}

function signOut() {
  localStorage.removeItem(AUTH_KEY);
  showToast('Signed out successfully', 'info');
  setTimeout(() => window.location.href = 'index.html', 800);
}

function getOrders() {
  try {
    const stored = localStorage.getItem(ORDERS_KEY);
    if (stored) return JSON.parse(stored);
    if (isLoggedIn()) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(MOCK_ORDERS));
      return MOCK_ORDERS;
    }
    return [];
  } catch { return []; }
}

function placeOrder(cartItems, address, payment) {
  const orders = getOrders();
  const newOrder = {
    id: `ORD-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    status: 'Processing',
    statusColor: 'blue',
    total: getCartSubtotal() + (getCartSubtotal() >= 50 ? 0 : 9.99) + getCartSubtotal() * 0.08,
    items: cartItems.map(item => ({ name: item.name, qty: item.qty, price: item.price, image: item.image })),
    tracking: `TRK-TM-${Math.random().toString(36).substr(2,8).toUpperCase()}`,
    address: `${address.street}, ${address.city}, ${address.state} ${address.zip}`
  };
  orders.unshift(newOrder);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  return newOrder;
}

function handleSignOut() { signOut(); }

function updateUserNav() {
  const user = getUser();
  const userNameEl = document.getElementById('nav-user-name');
  if (userNameEl && user) userNameEl.textContent = user.name.split(' ')[0];
}
