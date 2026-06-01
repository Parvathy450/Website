import React from 'react';
import { ShoppingBag, Menu, X, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Navbar = ({ activePage, setActivePage, toggleCart, openAuth }) => {
    const { cart, currentUser, logout } = useStore();
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const navLinks = [
        { name: 'Home', id: 'home' },
        { name: 'Shop', id: 'shop' },
        { name: 'Contact', id: 'contact' },
        { name: 'Admin', id: 'admin' },
    ];

    if (currentUser) {
        navLinks.splice(3, 0, { name: 'My Orders', id: 'orders' });
    }

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-rose-gold/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setActivePage('home')}>
                        <h1 className="text-3xl font-playfair italic text-rose-gold tracking-wider">Ester</h1>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => setActivePage(link.id)}
                                className={`text-sm tracking-widest uppercase hover:text-rose-gold transition-colors ${activePage === link.id ? 'text-rose-gold font-bold' : 'text-gray-600'
                                    }`}
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center space-x-4">
                        {currentUser ? (
                            <div className="flex items-center space-x-4">
                                <span className="text-[10px] uppercase tracking-widest text-rose-gold font-bold hidden sm:block">Hello, {currentUser.name.split(' ')[0]}</span>
                                <button
                                    onClick={logout}
                                    className="text-[10px] uppercase tracking-widest text-gray-500 hover:text-rose-gold"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={openAuth}
                                className="p-2 text-gray-600 hover:text-rose-gold transition-colors"
                                title="Login / Sign Up"
                            >
                                <User size={24} />
                            </button>
                        )}

                        <button
                            onClick={toggleCart}
                            className="relative p-2 text-gray-600 hover:text-rose-gold transition-colors"
                        >
                            <ShoppingBag size={24} />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-rose-gold rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* Mobile menu button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="p-2 text-gray-600 hover:text-rose-gold"
                            >
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-rose-gold/10">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => {
                                    setActivePage(link.id);
                                    setIsMenuOpen(false);
                                }}
                                className={`block w-full text-left px-3 py-2 text-base font-medium tracking-widest uppercase ${activePage === link.id ? 'text-rose-gold' : 'text-gray-600'
                                    }`}
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
