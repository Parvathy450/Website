import React from 'react';
import { X, Minus, Plus, ShoppingBag, CheckCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const CartOverlay = ({ isOpen, onClose, onCheckout }) => {
    const { cart, removeFromCart, updateQuantity, settings, currentUser, placeOrder } = useStore();
    const [orderComplete, setOrderComplete] = React.useState(false);
    const [lastOrder, setLastOrder] = React.useState(null);

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const handlePlaceOrder = () => {
        if (!currentUser) {
            alert('Please log in to place an order.');
            onCheckout();
            return;
        }
        const order = placeOrder();
        if (order) {
            setLastOrder(order);
            setOrderComplete(true);
            const message = order.items.map(item => `${item.name} (x${item.quantity})`).join(', ');
            const whatsappUrl = `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`New Order ${order.trackingNumber}:\n${message}\nTotal: $${order.total}`)}`;
            window.open(whatsappUrl, '_blank');
        }
    };

    const closeAndReset = () => {
        setOrderComplete(false);
        setLastOrder(null);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeAndReset}></div>

            <div className="absolute inset-y-0 right-0 max-w-full flex">
                <div className="w-screen max-w-md bg-cream shadow-2xl flex flex-col animate-slide-in-right">
                    <div className="flex-1 flex flex-col py-6 overflow-y-auto px-4 sm:px-6">
                        <div className="flex items-start justify-between">
                            <h2 className="text-2xl font-playfair text-gray-900">
                                {orderComplete ? 'Thank You' : 'Your Selection'}
                            </h2>
                            <button onClick={closeAndReset} className="p-2 text-gray-400 hover:text-gray-500">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="mt-8 flex-grow">
                            {orderComplete ? (
                                <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-6">
                                    <div className="p-6 bg-rose-gold text-white rounded-full">
                                        <CheckCircle size={48} />
                                    </div>
                                    <h3 className="text-3xl font-playfair text-gray-900 italic">Order Confirmed</h3>
                                    <p className="font-lato text-gray-600">
                                        Your elegant selection is being prepared. Your tracking number is:
                                    </p>
                                    <p className="font-mono text-2xl text-rose-gold font-bold tracking-widest bg-white px-6 py-3 border border-rose-gold/20">
                                        {lastOrder?.trackingNumber}
                                    </p>
                                    <button
                                        onClick={closeAndReset}
                                        className="mt-8 text-rose-gold font-bold uppercase tracking-widest text-xs border-b border-rose-gold"
                                    >
                                        Continue Shopping
                                    </button>
                                </div>
                            ) : cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-50">
                                    <ShoppingBag size={48} className="text-rose-gold" />
                                    <p className="font-lato italic">Your selection is empty</p>
                                </div>
                            ) : (
                                <ul role="list" className="-my-6 divide-y divide-rose-gold/10">
                                    {cart.map((product) => (
                                        <li key={product.id} className="py-6 flex">
                                            <div className="flex-shrink-0 w-24 h-32 border border-rose-gold/10 overflow-hidden">
                                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                            </div>

                                            <div className="ml-4 flex-1 flex flex-col">
                                                <div>
                                                    <div className="flex justify-between text-base font-medium text-gray-900">
                                                        <h3 className="font-playfair">{product.name}</h3>
                                                        <p className="ml-4 font-lato">${product.price * product.quantity}</p>
                                                    </div>
                                                    <p className="mt-1 text-sm text-gray-500 italic">{product.category}</p>
                                                </div>
                                                <div className="flex-1 flex items-end justify-between text-sm">
                                                    <div className="flex items-center space-x-2 border border-rose-gold/20 rounded-full px-2 py-1">
                                                        <button onClick={() => updateQuantity(product.id, -1)} className="p-1 hover:text-rose-gold"><Minus size={14} /></button>
                                                        <span className="font-lato w-6 text-center">{product.quantity}</span>
                                                        <button onClick={() => updateQuantity(product.id, 1)} className="p-1 hover:text-rose-gold"><Plus size={14} /></button>
                                                    </div>

                                                    <div className="flex">
                                                        <button
                                                            onClick={() => removeFromCart(product.id)}
                                                            className="font-medium text-rose-gold hover:text-rose-gold/80 underline underline-offset-4"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    {!orderComplete && (
                        <div className="border-t border-rose-gold/20 py-6 px-4 sm:px-6 bg-white/50">
                            <div className="flex justify-between text-base font-medium text-gray-900 mb-6">
                                <p className="font-lato uppercase tracking-widest">Subtotal</p>
                                <p className="font-lato text-xl">${total}</p>
                            </div>
                            <button
                                onClick={handlePlaceOrder}
                                disabled={cart.length === 0}
                                className="w-full flex justify-center items-center px-6 py-4 border border-transparent shadow-sm text-sm font-medium uppercase tracking-widest text-white bg-rose-gold hover:bg-rose-gold/90 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed"
                            >
                                {currentUser ? 'Confirm & Place Order' : 'Login to Checkout'}
                            </button>
                            <div className="mt-4 flex justify-center text-sm text-center text-gray-500">
                                <p>
                                    or{' '}
                                    <button
                                        type="button"
                                        className="text-rose-gold font-medium hover:text-rose-gold/80"
                                        onClick={closeAndReset}
                                    >
                                        Continue Shopping<span aria-hidden="true"> &rarr;</span>
                                    </button>
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CartOverlay;
