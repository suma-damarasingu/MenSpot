import { useState, useEffect } from 'react';

const STORAGE_KEY_PREFIX = 'menspot_data_';

const initialCategories = [
  { id: 'cat-1', name: 'Haircraft', desc: 'Precision haircuts and custom styling', active: true },
  { id: 'cat-2', name: 'Shaving', desc: 'Hot towel traditional shaves & beard trims', active: true },
  { id: 'cat-3', name: 'Coloring', desc: 'Highlights, full grey coverage and glossing', active: true },
  { id: 'cat-4', name: 'Treatment', desc: 'Deep scalp repair & restorative hair spa', active: true },
  { id: 'cat-7', name: 'Beard Styling', desc: 'Beard shaping, sculpting and conditioning', active: true },
  { id: 'cat-5', name: 'Massage', desc: 'Head, neck & shoulder stress release rituals', active: true },
  { id: 'cat-6', name: 'Facial', desc: 'Deep cleansing and skin rejuvenation', active: true },
  { id: 'cat-8', name: 'Grooming', desc: 'Complete personal grooming essentials', active: true },
  { id: 'cat-9', name: 'Kids', desc: 'Comfortable cuts for young clients', active: true }
];

const initialServices = [
  { id: '1', name: 'Precision Haircut', category: 'Haircraft', desc: 'A considered cut, tailored to your texture and style.', time: '45 min', price: 750, discount: 0, img: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=900&q=85', active: true, featured: true, rating: 4.9, reviewsCount: 124 },
  { id: '2', name: 'Royal Shave', category: 'Shaving', desc: 'Hot towels, traditional technique and a pristine finish.', time: '35 min', price: 550, discount: 10, img: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85', active: true, featured: true, rating: 4.9, reviewsCount: 98 },
  { id: '3', name: 'Signature Colour', category: 'Coloring', desc: 'Dimension, shine and care from our colour specialists.', time: '120 min', price: 3200, discount: 15, img: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=85', active: true, featured: true, rating: 4.8, reviewsCount: 76 },
  { id: '4', name: 'Restorative Hair Spa', category: 'Treatment', desc: 'Deep repair ritual for healthier, stronger-looking hair.', time: '60 min', price: 1400, discount: 0, img: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=85', active: true, featured: false, rating: 4.9, reviewsCount: 110 },
  { id: '5', name: 'Head & Shoulder Ritual', category: 'Massage', desc: 'A focused massage to unwind and reset stress levels.', time: '30 min', price: 650, discount: 0, img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85', active: true, featured: false, rating: 4.7, reviewsCount: 54 },
  { id: '6', name: 'Beard Sculpting & Trim', category: 'Shaving', desc: 'Detailed razor line-up and organic beard oil conditioning.', time: '30 min', price: 450, discount: 5, img: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85', active: true, featured: false, rating: 4.9, reviewsCount: 89 }
];

const initialBookings = [
  { id: 'BK-1001', customerName: 'Alex Mercer', customerEmail: 'alex@menspot.in', customerPhone: '+91 98765 43210', serviceId: '1', serviceName: 'Precision Haircut', date: '2026-08-01', time: '11:30 AM', stylist: 'Arjun Mehta', notes: 'Prefers classic fade', status: 'Accepted', price: 750, createdAt: '2026-07-28' },
  { id: 'BK-1002', customerName: 'Kabir Shah', customerEmail: 'kabir@example.com', customerPhone: '+91 98111 22334', serviceId: '2', serviceName: 'Royal Shave', date: '2026-08-01', time: '10:30 AM', stylist: 'Rohan Malhotra', notes: 'Sensitive skin', status: 'Pending', price: 550, createdAt: '2026-07-29' },
  { id: 'BK-1003', customerName: 'Priya Menon', customerEmail: 'priya@example.com', customerPhone: '+91 98222 33445', serviceId: '3', serviceName: 'Signature Colour', date: '2026-08-02', time: '02:00 PM', stylist: 'Maya Kapoor', notes: '', status: 'Accepted', price: 3200, createdAt: '2026-07-29' },
  { id: 'BK-1004', customerName: 'Dev Patel', customerEmail: 'dev@example.com', customerPhone: '+91 98333 44556', serviceId: '4', serviceName: 'Restorative Hair Spa', date: '2026-07-25', time: '04:00 PM', stylist: 'Arjun Mehta', notes: '', status: 'Completed', price: 1400, createdAt: '2026-07-20' }
];

const initialCustomers = [
  { id: 'CUST-1', name: 'Alex Mercer', username: 'Alex', email: 'alex@menspot.in', phone: '+91 98765 43210', status: 'Active', joined: '2025-01-15', totalBookings: 8 },
  { id: 'CUST-2', name: 'Kabir Shah', username: 'Kabir', email: 'kabir@example.com', phone: '+91 98111 22334', status: 'Active', joined: '2025-03-22', totalBookings: 4 },
  { id: 'CUST-3', name: 'Priya Menon', username: 'Priya', email: 'priya@example.com', phone: '+91 98222 33445', status: 'Active', joined: '2025-04-10', totalBookings: 6 },
  { id: 'CUST-4', name: 'Rohan Sharma', username: 'RohanS', email: 'rohan.s@example.com', phone: '+91 98444 55667', status: 'Disabled', joined: '2025-02-01', totalBookings: 1 }
];

const initialMemberships = [
  { id: 'M-1', name: 'SILVER', price: 999, discountPercent: 10, savings: '10% service savings', popular: false, desc: 'Ideal for monthly haircut & grooming routines', active: true, features: ['10% savings on all haircut & shave rituals', 'Easy online appointment rescheduling', '10% off all styling products'] },
  { id: 'M-2', name: 'GOLD', price: 1999, discountPercent: 15, savings: '15% savings + priority booking', popular: true, desc: 'Our most popular plan for stylish gentlemen', active: true, features: ['15% savings on all salon services', 'Priority weekend booking slots', 'Exclusive monthly festival offers', '15% off all retail styling products'] },
  { id: 'M-3', name: 'PLATINUM', price: 3499, discountPercent: 20, savings: '20% savings + concierge care', popular: false, desc: 'VIP access and unlimited pampering', active: true, features: ['Unlimited hot towel refreshes', 'Dedicated master stylist reservation', '20% savings on all services & products', 'Complimentary guest welcome drinks'] }
];

const initialDiscounts = [
  { id: 'D-1', code: 'WELCOME15', discountPercent: 15, validUntil: '2026-12-31', active: true, desc: '15% Off for all new salon guests' },
  { id: 'D-2', code: 'FESTIVAL20', discountPercent: 20, validUntil: '2026-08-31', active: true, desc: 'Festival season Special grooming discount' },
  { id: 'D-3', code: 'SUMMER10', discountPercent: 10, validUntil: '2026-07-31', active: false, desc: 'Summer hair spa retreat special' }
];

const initialInventory = [
  { id: 'INV-1', name: 'Matte Clay Hair Wax 100g', category: 'Hair Styling', price: 850, stock: 35, minStock: 10, status: 'In Stock' },
  { id: 'INV-2', name: 'Organic Beard Oil 50ml', category: 'Beard Care', price: 650, stock: 8, minStock: 10, status: 'Low Stock' },
  { id: 'INV-3', name: 'Argan Oil Shampoo 250ml', category: 'Hair Care', price: 1200, stock: 24, minStock: 5, status: 'In Stock' },
  { id: 'INV-4', name: 'Precision Cut Razor Blades (100pk)', category: 'Equipment', price: 450, stock: 3, minStock: 5, status: 'Low Stock' }
];

const initialNotifications = [
  { id: 'N-1', title: 'Booking Confirmed', message: 'Your appointment for Precision Haircut on Aug 1, 11:30 AM is confirmed.', time: '2 hours ago', read: false, type: 'booking' },
  { id: 'N-2', title: 'Special Festival Offer', message: 'Use code FESTIVAL20 to get 20% off your next hair spa ritual.', time: '1 day ago', read: false, type: 'offer' },
  { id: 'N-3', title: 'Membership Reward', message: 'You earned 150 loyalty reward points on your last visit!', time: '3 days ago', read: true, type: 'reward' }
];

// Helper for LocalStorage
const loadStorage = (key, fallback) => {
  try {
    const item = localStorage.getItem(STORAGE_KEY_PREFIX + key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    return fallback;
  }
};

const saveStorage = (key, data) => {
  try {
    localStorage.setItem(STORAGE_KEY_PREFIX + key, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('menspot_store_update', { detail: { key, data } }));
  } catch (e) {
    console.error('Storage write failed:', e);
  }
};

export const store = {
  getTheme: () => loadStorage('theme', 'light'),
  setTheme: (theme) => {
    saveStorage('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark-theme');
      document.body.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
      document.body.classList.remove('dark-theme');
    }
  },

  getCategories: () => loadStorage('categories', initialCategories),
  setCategories: (data) => saveStorage('categories', data),

  getServices: () => loadStorage('services', initialServices),
  setServices: (data) => saveStorage('services', data),

  getBookings: () => loadStorage('bookings', initialBookings),
  setBookings: (data) => saveStorage('bookings', data),

  getCustomers: () => loadStorage('customers', initialCustomers),
  setCustomers: (data) => saveStorage('customers', data),

  getMemberships: () => loadStorage('memberships', initialMemberships),
  setMemberships: (data) => saveStorage('memberships', data),

  getDiscounts: () => loadStorage('discounts', initialDiscounts),
  setDiscounts: (data) => saveStorage('discounts', data),

  getInventory: () => loadStorage('inventory', initialInventory),
  setInventory: (data) => saveStorage('inventory', data),

  getNotifications: () => loadStorage('notifications', initialNotifications),
  setNotifications: (data) => saveStorage('notifications', data),

  getSettings: () => loadStorage('settings', {
    reminders: true, bookingUpdates: true, promotions: true, membershipUpdates: true,
    profileVisible: true, personalizedRecommendations: true
  }),
  setSettings: (data) => saveStorage('settings', data),

  getFavourites: () => loadStorage('favourites', ['1', '3']),
  setFavourites: (data) => saveStorage('favourites', data),

  getSession: () => {
    try {
      const s = localStorage.getItem('menspot-session');
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  },

  setSession: (session) => {
    localStorage.setItem('menspot-session', JSON.stringify(session));
    window.dispatchEvent(new CustomEvent('menspot_store_update', { detail: { key: 'session', data: session } }));
  },

  clearSession: () => {
    localStorage.removeItem('menspot-session');
    window.dispatchEvent(new CustomEvent('menspot_store_update', { detail: { key: 'session', data: null } }));
  }
};

export function useStoreState() {
  const [theme, setThemeState] = useState(store.getTheme());
  const [categories, setCategoriesState] = useState(store.getCategories());
  const [services, setServicesState] = useState(store.getServices());
  const [bookings, setBookingsState] = useState(store.getBookings());
  const [customers, setCustomersState] = useState(store.getCustomers());
  const [memberships, setMembershipsState] = useState(store.getMemberships());
  const [discounts, setDiscountsState] = useState(store.getDiscounts());
  const [inventory, setInventoryState] = useState(store.getInventory());
  const [notifications, setNotificationsState] = useState(store.getNotifications());
  const [settings, setSettingsState] = useState(store.getSettings());
  const [favourites, setFavouritesState] = useState(store.getFavourites());
  const [session, setSessionState] = useState(store.getSession());

  useEffect(() => {
    // Initial sync of theme to body
    const initialT = store.getTheme();
    if (initialT === 'dark') {
      document.documentElement.classList.add('dark-theme');
      document.body.classList.add('dark-theme');
    }

    const handleUpdate = (e) => {
      const { key } = e.detail || {};
      if (key === 'theme' || !key) setThemeState(store.getTheme());
      if (key === 'categories' || !key) setCategoriesState(store.getCategories());
      if (key === 'services' || !key) setServicesState(store.getServices());
      if (key === 'bookings' || !key) setBookingsState(store.getBookings());
      if (key === 'customers' || !key) setCustomersState(store.getCustomers());
      if (key === 'memberships' || !key) setMembershipsState(store.getMemberships());
      if (key === 'discounts' || !key) setDiscountsState(store.getDiscounts());
      if (key === 'inventory' || !key) setInventoryState(store.getInventory());
      if (key === 'notifications' || !key) setNotificationsState(store.getNotifications());
      if (key === 'settings' || !key) setSettingsState(store.getSettings());
      if (key === 'favourites' || !key) setFavouritesState(store.getFavourites());
      if (key === 'session' || !key) setSessionState(store.getSession());
    };

    window.addEventListener('menspot_store_update', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('menspot_store_update', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return {
    theme,
    toggleTheme: () => {
      const next = theme === 'light' ? 'dark' : 'light';
      store.setTheme(next);
      setThemeState(next);
    },
    setThemeMode: (mode) => {
      store.setTheme(mode);
      setThemeState(mode);
    },
    categories,
    addCategory: (cat) => {
      const list = [...store.getCategories(), { ...cat, id: 'cat-' + Date.now(), active: cat.active ?? true }];
      store.setCategories(list);
    },
    updateCategory: (id, fields) => {
      const previous = store.getCategories().find(c => c.id === id);
      const list = store.getCategories().map(c => c.id === id ? { ...c, ...fields } : c);
      store.setCategories(list);
      if (previous && fields.name && fields.name !== previous.name) {
        store.setServices(store.getServices().map(service => service.category === previous.name ? { ...service, category: fields.name } : service));
      }
    },
    deleteCategory: (id) => {
      const list = store.getCategories().filter(c => c.id !== id);
      store.setCategories(list);
    },
    toggleCategoryActive: (id) => {
      const list = store.getCategories().map(c => c.id === id ? { ...c, active: !c.active } : c);
      store.setCategories(list);
    },
    services,
    addService: (newService) => {
      const list = [ { ...newService, id: Date.now().toString(), active: true, rating: 5.0, reviewsCount: 1 }, ...store.getServices() ];
      store.setServices(list);
    },
    updateService: (id, updatedFields) => {
      const list = store.getServices().map(s => s.id === id ? { ...s, ...updatedFields } : s);
      store.setServices(list);
    },
    deleteService: (id) => {
      const list = store.getServices().filter(s => s.id !== id);
      store.setServices(list);
    },
    toggleServiceActive: (id) => {
      const list = store.getServices().map(s => s.id === id ? { ...s, active: !s.active } : s);
      store.setServices(list);
    },
    bookings,
    addBooking: (bookingData) => {
      const newBk = {
        ...bookingData,
        id: 'BK-' + Math.floor(1000 + Math.random() * 9000),
        status: 'Pending',
        createdAt: new Date().toISOString().split('T')[0]
      };
      const list = [newBk, ...store.getBookings()];
      store.setBookings(list);
      const notifs = [
        { id: 'N-' + Date.now(), title: 'New Booking Request', message: `Booking for ${newBk.serviceName} on ${newBk.date} at ${newBk.time}`, time: 'Just now', read: false, type: 'booking' },
        ...store.getNotifications()
      ];
      store.setNotifications(notifs);
      return newBk;
    },
    updateBookingStatus: (id, newStatus) => {
      const list = store.getBookings().map(b => b.id === id ? { ...b, status: newStatus } : b);
      store.setBookings(list);
    },
    customers,
    updateCustomer: (id, updatedFields) => {
      const list = store.getCustomers().map(c => c.id === id ? { ...c, ...updatedFields } : c);
      store.setCustomers(list);
    },
    toggleCustomerStatus: (id) => {
      const list = store.getCustomers().map(c => c.id === id ? { ...c, status: c.status === 'Active' ? 'Disabled' : 'Active' } : c);
      store.setCustomers(list);
    },
    memberships,
    addMembership: (plan) => {
      const list = [...store.getMemberships(), { ...plan, id: 'M-' + Date.now(), active: plan.active ?? true }];
      store.setMemberships(list);
    },
    updateMembership: (id, updated) => {
      const list = store.getMemberships().map(m => m.id === id ? { ...m, ...updated } : m);
      store.setMemberships(list);
    },
    deleteMembership: (id) => {
      const list = store.getMemberships().filter(m => m.id !== id);
      store.setMemberships(list);
    },
    toggleMembershipActive: (id) => {
      const list = store.getMemberships().map(m => m.id === id ? { ...m, active: !m.active } : m);
      store.setMemberships(list);
    },
    discounts,
    addDiscount: (promo) => {
      const list = [{ ...promo, id: 'D-' + Date.now(), active: true }, ...store.getDiscounts()];
      store.setDiscounts(list);
    },
    updateDiscount: (id, updated) => {
      const list = store.getDiscounts().map(d => d.id === id ? { ...d, ...updated } : d);
      store.setDiscounts(list);
    },
    deleteDiscount: (id) => {
      const list = store.getDiscounts().filter(d => d.id !== id);
      store.setDiscounts(list);
    },
    toggleDiscountActive: (id) => {
      const list = store.getDiscounts().map(d => d.id === id ? { ...d, active: !d.active } : d);
      store.setDiscounts(list);
    },
    inventory,
    addInventoryItem: (item) => {
      const newItem = { ...item, id: 'INV-' + Date.now(), status: item.stock <= item.minStock ? 'Low Stock' : 'In Stock' };
      const list = [newItem, ...store.getInventory()];
      store.setInventory(list);
    },
    updateInventoryStock: (id, delta) => {
      const list = store.getInventory().map(inv => {
        if (inv.id === id) {
          const newStock = Math.max(0, inv.stock + delta);
          return { ...inv, stock: newStock, status: newStock <= inv.minStock ? 'Low Stock' : 'In Stock' };
        }
        return inv;
      });
      store.setInventory(list);
    },
    deleteInventoryItem: (id) => {
      const list = store.getInventory().filter(inv => inv.id !== id);
      store.setInventory(list);
    },
    favourites,
    toggleFavourite: (serviceId) => {
      const current = store.getFavourites();
      const updated = current.includes(serviceId)
        ? current.filter(id => id !== serviceId)
        : [...current, serviceId];
      store.setFavourites(updated);
    },
    notifications,
    markNotificationRead: (id) => {
      const list = store.getNotifications().map(n => n.id === id ? { ...n, read: true } : n);
      store.setNotifications(list);
    },
    deleteNotification: (id) => {
      const list = store.getNotifications().filter(n => n.id !== id);
      store.setNotifications(list);
    },
    clearAllNotifications: () => {
      store.setNotifications([]);
    },
    settings,
    updateSettings: (fields) => {
      store.setSettings({ ...store.getSettings(), ...fields });
    },
    session,
    updateProfile: (profileFields) => {
      const current = store.getSession() || {};
      const updated = { ...current, ...profileFields };
      store.setSession(updated);
    }
  };
}
