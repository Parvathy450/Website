import React, { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

const INITIAL_PRODUCTS = [
    { id: 1, name: 'Silk Floral Gown', price: 250, category: 'Gowns', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80', description: 'A luxurious silk gown with delicate floral embroidery.' },
    { id: 2, name: 'Velvet Evening Wrap', price: 120, category: 'Accessories', image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29b?w=800&q=80', description: 'Soft velvet wrap for elegant evening wear.' },
    { id: 3, name: 'Rose Gold Clutch', price: 85, category: 'Accessories', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fd113944?w=800&q=80', description: 'Classic rose gold clutch with metallic finish.' },
    { id: 4, name: 'Lace Wedding Veil', price: 150, category: 'Bridal', image: 'https://images.unsplash.com/photo-1550005816-09246d377488?w=800&q=80', description: 'Exquisite handmade lace veil for that special day.' },
];

const INITIAL_CATEGORIES = ['All', 'Gowns', 'Accessories', 'Bridal'];

const INITIAL_SETTINGS = {
    whatsapp: '+1234567890',
    instagram: 'ester_boutique',
    location: 'Downtown Luxury Square, City',
    adminPassword: 'admin', // In a real app, this wouldn't be in localStorage like this, but per requirements...
};

export const StoreProvider = ({ children }) => {
    const [products, setProducts] = useState(() => {
        const saved = localStorage.getItem('ester_products');
        return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    });

    const [categories, setCategories] = useState(() => {
        const saved = localStorage.getItem('ester_categories');
        return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
    });

    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('ester_settings');
        return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
    });

    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem('ester_cart');
        return saved ? JSON.parse(saved) : [];
    });

    const [users, setUsers] = useState(() => {
        const saved = localStorage.getItem('ester_users');
        return saved ? JSON.parse(saved) : [];
    });

    const [currentUser, setCurrentUser] = useState(() => {
        const saved = localStorage.getItem('ester_currentUser');
        return saved ? JSON.parse(saved) : null;
    });

    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem('ester_orders');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => localStorage.setItem('ester_products', JSON.stringify(products)), [products]);
    useEffect(() => localStorage.setItem('ester_categories', JSON.stringify(categories)), [categories]);
    useEffect(() => localStorage.setItem('ester_settings', JSON.stringify(settings)), [settings]);
    useEffect(() => localStorage.setItem('ester_cart', JSON.stringify(cart)), [cart]);
    useEffect(() => localStorage.setItem('ester_users', JSON.stringify(users)), [users]);
    useEffect(() => localStorage.setItem('ester_currentUser', JSON.stringify(currentUser)), [currentUser]);
    useEffect(() => localStorage.setItem('ester_orders', JSON.stringify(orders)), [orders]);

    const login = (email, password) => {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            setCurrentUser(user);
            return true;
        }
        return false;
    };

    const signup = (userData) => {
        if (users.find(u => u.email === userData.email)) return false;
        const newUser = { ...userData, id: Date.now(), orders: [] };
        setUsers(prev => [...prev, newUser]);
        setCurrentUser(newUser);
        return true;
    };

    const logout = () => setCurrentUser(null);

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === productId) {
                const newQty = item.quantity + delta;
                return newQty > 0 ? { ...item, quantity: newQty } : item;
            }
            return item;
        }));
    };

    const clearCart = () => setCart([]);

    const placeOrder = () => {
        if (!currentUser) return false;
        const newOrder = {
            id: Date.now(),
            trackingNumber: 'EST' + Math.random().toString(36).substring(2, 8).toUpperCase(),
            userId: currentUser.id,
            items: [...cart],
            total: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
            status: 'Pending',
            date: new Date().toLocaleDateString(),
        };
        setOrders(prev => [newOrder, ...prev]);
        clearCart();
        return newOrder;
    };

    const updateOrderStatus = (orderId, status) => {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    };

    const addProduct = (product) => setProducts(prev => [...prev, { ...product, id: Date.now() }]);
    const updateProduct = (updatedProduct) => setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));

    const value = {
        products, categories, settings, cart, users, currentUser, orders,
        addToCart, removeFromCart, updateQuantity, clearCart,
        login, signup, logout, placeOrder, updateOrderStatus,
        addProduct, updateProduct, deleteProduct, setSettings, setCategories,
    };

    return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};
